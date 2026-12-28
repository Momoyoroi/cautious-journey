// 回帰テスト(画面なし)。使い方: node tools/test.js   (playwright が必要)。NGが1つでもあれば終了コード1
// 対象のファイル: 何も書かなければ本体の index3.html。前の版は node tools/test.js index.html(.html で終わる引数が対象のファイル)
// 新しい仕様を足したら、ここにも確認を足す。各セクションは新しいページで動く(前のセクションの状態を持ち越さない)
const {chromium}=require('playwright');const path=require('path');
const ARGS=process.argv.slice(2),FILE=ARGS.find(a=>a.endsWith('.html'))||'index3.html';
const SECS=[
['説明文',async()=>{const out=[];const ok=(n,c,x)=>out.push((c?'OK  ':'NG  ')+n+(x!==undefined&&!c?' → '+JSON.stringify(x):''));
 FX.speed=Object.keys(FX.sc).find(k=>!FX.sc[k])||FX.speed;

 // card texts: no 。 at end of lines
 let bad=[];Object.keys(T).forEach(id=>{try{const h=withP(()=>fx(mk(id,0)));h.split('<br>').forEach(l=>{if(l.endsWith('。'))bad.push(id+':'+l)})}catch(e){bad.push(id+' ERR '+e.message)}});ok('カード面の行末に。なし '+bad.slice(0,3).join(' | '),!bad.length);
 bad=[];Object.keys(T).forEach(id=>{try{const h=withP(()=>cdHtml(mk(id,0),true));if(/。<|。$/.test(h))bad.push(id)}catch(e){bad.push(id+' ERR '+e.message)}});ok('カード詳細の行末に。なし '+bad.slice(0,5).join(','),!bad.length);
 
 return out}],
['ナチュリファクト',async()=>{const out=[];const ok=(n,c,x)=>out.push((c?'OK  ':'NG  ')+n+(x!==undefined&&!c?' → '+JSON.stringify(x):''));
 FX.speed=Object.keys(FX.sc).find(k=>!FX.sc[k])||FX.speed;

 FX.speed=Object.keys(FX.sc).find(k=>!FX.sc[k])||FX.speed;
 const ex=(nrs=[])=>{expStart();CRS.ex.t='b';nrs.forEach(id=>nrGet(id,'テスト'))};
 const bt=(es,nrs)=>{ex(nrs);CRS.ex.t=es.includes('boss')?'boss':es.includes('sw')?'sw':'b';FIGHT.t={n:'t',es};init('t')};
 const run1=async f=>{busy=false;await f()};
 // 蝶霊
 bt(['B'],['papiyo']);ok('蝶霊パピヨ: 1ターン目にバリア60',P.bl==60,P.bl);
 bt(['B'],[]);ok('なし: バリア0',P.bl==0,P.bl);
 // 冷霊
 bt(['B'],['rei']);ok('冷霊レイ: 敵HP100→60',G.es[0].hp==60,G.es[0].hp);
 bt(['B'],['rei']);G.es[0].hp=120;lvAdd(G.es[0],'ddown',5,3);nrFire('battleStart',{ly:'dmg'});ok('冷霊レイ: 被ダメージ増加がかからない',G.es[0].hp==80,G.es[0].hp);
 // ルシフ
 bt(['B'],['lucif']);ok('蛍霊ルシフ: フィールドの1枚に維持',LVL().flat().filter(c=>c.en.includes('keep')).length==1);
 // 瞑想ディスク
 bt(['B'],['disk']);{const b0=P.bl,c=mk('chain',0);await useCard(c);const d1=P.bl-b0,exp=pow(V(pst('def')),V(100),1);await useCard(mk('chain',0));ok('瞑想ディスク: 初めてのパッシブでバリア(パーティ防御力×100)',d1==exp&&P.bl-b0==exp,[d1,exp,P.bl-b0])}
 // ホルダーボム
 bt(['B','B'],['hbomb']);[0,1].forEach(l=>{const c=mk('poke',0);c.z='lane';c.col=l;Z.lane[l][0]=c});{const h0=G.es.map(e=>e.hp);G.en=9;await take(0,'h');const h1=G.es.map(e=>e.hp);await take(1,'h');const h2=G.es.map(e=>e.hp),d=pow(V(pst('atk')),V(75));ok('ホルダーボム: 初めてのストックで全体ダメージ、2回目は無し',h0[0]-h1[0]==d&&h0[1]-h1[1]==d&&h1[0]==h2[0],[h0,h1,h2,d])}
 // 硬質ペンダント
 bt(['B'],['pendant']);{const b0=P.bl;emit('turnEnd');const d1=P.bl-b0;G.tc['ディフェンス']=1;const b1=P.bl;emit('turnEnd');ok('硬質ペンダント: ディフェンスなしでバリア50、ありで無し',d1==pow(V(pst('def')),V(50),1)&&P.bl==b1,[d1])}
 // 吸血ストロー
 bt(['B','B'],['straw']);{P.hp=100;const m=maxHp();recv(G.es[0],9999);const h1=P.hp;recv(G.es[1],9999);ok('吸血ストロー: 初めて倒した時だけHP4%',h1==100+rd(m*(T.obsid?.04:.03))&&P.hp==h1,[h1,P.hp,m])}
 // スタンプラリー
 ex(['stamp']);{const c0=CRS.coin,has=CRS.deck[0].id;deckAdd(has,0,'t');deckAdd('lbolt',0,'t');deckAdd('wit',0,'t');deckAdd('moon',0,'t');const c1=CRS.coin;deckAdd('pokeP',0,'t');deckAdd('lbolt',0,'t');const c2=CRS.coin;ok('スタンプラリー: 3種では0、強化版・既存・重複は数えない',c1==c0&&c2==c0,[c0,c1,c2,nrLeft(nrRow('stamp'))]);deckAdd('flip',0,'t');ok('スタンプラリー: 4種目で養貨30',CRS.coin==c0+(T.obsid?30:10),CRS.coin)}
 // 枝木の斧
 bt(['B'],[]);{const a0=amt(mk('poke',0));ex(['axe']);FIGHT.t={n:'t',es:['B']};init('t');const a1=amt(mk('poke',0)),b1=amt(mk('dfS',0));ok('枝木の斧: 通常攻撃×1.2',a1==rd(pow(V(statv(0,'atk')),V(100),1.2)),[a0,a1])}
 // 大容量水筒
 ex(['bottle']);ok('大容量水筒: 休憩所37.5%',restPct()==37.5,restRate());{CRS.hp=10;doRest();ok('大容量水筒: 回復量',CRS.hp==10+Math.round(maxHp()*.375),CRS.hp)}
 // 採果バサミ・業務用シュレッダー
 ex(['scissors','shredder']);{CRS.hp=10;CRS.coin=999;CRS.ex.t='shop';nextStage();ok('採果バサミ: ボタマーチャでHP16%',CRS.hp==10+rd(maxHp()*(T.obsid?.16:.1)),CRS.hp);ok('シュレッダー: 除去0',rmCost()==0);rmCard(CRS.deck[0].id);ok('シュレッダー: 無料は回数に数えない・2回目は有料',(CRS.rm||0)==0&&rmCost()>0&&CRS.coin==999,[CRS.rm,rmCost()])}
 // トルネード
 bt(['B'],['tornado']);{G.en=3;doShuffle();const e0=G.en;OPS.shuf({});const e1=G.en;ok('トルネード: 効果のシャッフル+1、内部のシャッフルは0',e0==3&&e1==4,[e0,e1]);G.sh=-1;G.en=3;for(let i=0;i<20;i++)if(LVL().flat().length>val(CFG.shufN)){const c=LVL().flat()[0];move(c,'disc')}await shufBtn();ok('トルネード: ボタン+1',G.en==4,G.en)}
 // さすまた
 bt(['B','B'],['sasumata']);ok('警察さすまた: 雑魚1体が行動不能',G.es.filter(e=>e.sk).length==1);
 bt(['sw'],['sasumata']);ok('警察さすまた: 中ボスには効かない',G.es.filter(e=>e.sk).length==0);
 bt(['boss'],['sasumata']);ok('警察さすまた: ボスには効かない',G.es.filter(e=>e.sk).length==0);
 // 機構腕時計・快速シューズ・ポン
 bt(['B'],['watch','shoes']);{const e1=G.en;start();ok('快速シューズ1T+1・機構腕時計2T+1',e1==val(CFG.en)+1&&G.en==val(CFG.en)+1,[e1,G.en])}
 bt(['B'],['pon']);ok('ポン: 1ターン目+5',G.en==val(CFG.en)+5,G.en);
 // イオンジュース
 bt(['B'],['ion']);{OPS.lv({en:1,e:G.es[0]},'fatigue',1,1,'パーティ');const f1=lvTop(P,'fatigue');OPS.lv({en:1,e:G.es[0]},'fatigue',1,1,'パーティ');ok('イオンジュース: 初めての疲労だけ無効',f1==0&&lvTop(P,'fatigue')==1,[f1,lvTop(P,'fatigue')])}
 // 地層の脂身
 bt(['sw'],['fat']);ok('地層の脂身: 中ボスにLv3弱化2T',lvTop(G.es[0],'down')==3,G.es[0].st.lv);
 bt(['B'],['fat']);ok('地層の脂身: 雑魚戦は無し',!lvTop(G.es[0],'down'));
 bt(['boss'],['fat']);ok('地層の脂身: ボス戦は無し',!lvTop(G.es[0],'down'));
 // 多重コンデンサ
 ex([]);{CRS.deck=CRS.deck.filter(c=>c.id!='thunderUp');ok('多重コンデンサ: 電荷分離が無いと出ない',!nrPool().some(r=>r.id=='condenser'));CRS.deck.push(mk('thunderUp',1));ok('多重コンデンサ: 電荷分離があると出る',nrPool().some(r=>r.id=='condenser'));nrGet('condenser','t');FIGHT.t={n:'t',es:['B','B']};init('t');const c=mk('thunderUp',1);ok('多重コンデンサ: 対象選択と攻撃が付く',c.ops[0][0]=='tgt'&&c.ops.some(q=>q[0]=='hit'),c.ops);const h0=G.es[1].hp,ch=RUN.ask[1]||0;PRE=G.es[1];await useCard(c);PRE=null;ok('多重コンデンサ: チャージ+1と単体攻撃(持ち主の攻撃力×100)',(RUN.ask[1]||0)==ch+1&&h0-G.es[1].hp==pow(V(statv(1,'atk')),V(100),mulBox(P,c))&&G.es[0].hp==G.es[0].mhp,[ch,RUN.ask[1],h0,G.es[1].hp]);ok('多重コンデンサ: カード面',withP(()=>fx(c)),withP(()=>fx(c)))}
 // 水見鶏
 ex([]);{CRS.deck.push(mk('rain',0));nrGet('kuina','t');const c=mk('rain',0);ok('水見鶏: 通り雨にLv4バリア脆化',c.ops.some(q=>q[0]=='lv'&&q[1]=='bdown'&&q[2]==4),withP(()=>fx(c)))}
 // 集熱砥石
 ex([]);{FIGHT.t={n:'t',es:['B']};init('t');const c0=mk('flameEdge',0);staSync(c0);const a0=amt(c0);nrGet('whetstone','t');const c=mk('flameEdge',0);staSync(c);ok('集熱砥石: 炎の刃角×1.2',amt(c)==pow(V(statv(0,'atk')),c.pw[0],mulBox(P,c)*1.2),[a0,amt(c)])}
 // 肉切り包丁・手配書集・トレジャーハンド
 bt(['boss'],['cleaver','wanted','thand','cat']);{CRS.ex.t='boss';P.hp=50;G.es[0].hp=0;G.es[0].dead=1;G.over='勝利!';const c0=CRS.coin;courseEnd();ok('肉切り包丁: ボス戦後HP25%',CRS.hp==50+rd(maxHp()*(T.obsid?.25:.18)),CRS.hp);ok('手配書集: ボスの養貨×1.5+まねきネコ3',CRS.coin-c0==rd(G.pts*val(RW.coef)*1.5)+3,[CRS.coin-c0]);ok('層ボス: 先にレアの3択とナチュリファクトの3択',G.rew&&G.rew.length==3);pickRew(-1);pickRew2(-1);ok('トレジャーハンド: ボス戦後に1択',G.rew2&&G.rew2.length==1&&G.rew2[0].t=='nr',G.rew2);const id=G.rew2[0].id;pickRew2(0);ok('トレジャーハンド: 取るとスカウトへ',hasNR(id)&&G.scv,G.scv)}
 bt(['sw'],['thand']);{CRS.ex.t='sw';G.es[0].dead=1;G.over='勝利!';courseEnd();ok('中ボス戦: 通常の報酬',!!G.rew);pickRew(-1);ok('中ボス戦: 追加の3択が必ず出る',!!G.rew2);pickRew2(-1);ok('トレジャーハンド: 中ボス戦の報酬の後に1択',G.rew2&&G.rew2.length==1&&G.rew2[0].t=='nr',G.rew2);pickRew2(-1);ok('取らない→スカウト',G.scv&&!G.rew2)}
 bt(['B'],['thand']);{CRS.ex.t='b';G.es[0].dead=1;G.over='勝利!';courseEnd();pickRew(-1);if(G.rew2)pickRew2(-1);ok('トレジャーハンド: 雑魚戦は無し',G.scv&&!G.rew2)}
 // パイルバンカー・ブラックマント・ダイヤル
 bt(['B'],['pile','mantle','dial']);{for(let i=0;i<24;i++)emit('used',mk('poke',0));ok('パイルバンカー: 24回では無し',!lvTop(P,'up'),nrLeft(nrRow('pile')));emit('used',mk('poke',0));ok('パイルバンカー: 25回でLv3増強',lvTop(P,'up')==3);const b0=P.bl;for(let i=0;i<12;i++)emit('used',mk('wit',0));ok('ブラックマント: 12回でバリア300',P.bl-b0==pow(V(pst('def')),V(300),1),P.bl-b0);const e0=G.en;for(let i=0;i<50;i++)emit('used',mk('dfS',0));ok('壊れたダイヤル: 50回でスタミナ4',G.en-e0==4,G.en-e0);ok('累計は戦闘をまたぐ',(FIGHT.t={n:'t',es:['B']},init('t'),CRS.nrc['pile:0']==25),CRS.nrc);ok('状況: あと〇と回数',uiNR().includes('あと25')&&uiNR().includes('オフェンス 25回'),uiNR().slice(0,300))}
 // 遅刻クッション
 bt(['B'],['cushion']);{G.hitE=0;recv(P,10);start();ok('遅刻クッション: HPが減った次のターンにバリア60',P.bl==pow(V(pst('def')),V(60),1),P.bl);P.bl=50;recv(P,10);start();ok('バリアで防いだら無し',P.bl==0,P.bl)}
 // 精錬手裏剣
 bt(['B','B'],['shuriken']);{const h0=G.es[0].hp;OPS.smash({},1);const h1=G.es[0].hp;emit('effDisc',LVL().flat()[0]);ok('精錬手裏剣: カード破壊では無し、自分の捨てで全体ダメージ',h0==h1&&h0-G.es[0].hp==pow(V(pst('atk')),V(40)),[h0,h1,G.es[0].hp])}
 // 倍々
 bt(['B'],['baibai']);{const e0=G.en;OPS.gainEn({},1);const e1=G.en;OPS.gainEn({},1);ok('倍々ファイター: 初めての時だけ+2',e1-e0==3&&G.en-e1==1,[e0,e1,G.en])}
 // 仕込み針
 bt(['B','B'],['needle']);{OPS.lv({c:{}},'down',2,1,'敵全体');const t1=G.es.map(e=>e.st.lv.down[0].t);OPS.lv({c:{}},'down',3,1,'敵全体');ok('仕込み針: 初めての弱化を全員2ターン延長',t1.every(t=>t==3)&&G.es[0].st.lv.down.find(x=>x.L==3).t==1,t1)}
 // 癒しの風鈴・マッチングアプリング・バナナ
 bt(['B'],['bell','ring']);{P.hp=50;G.hp0=50;start();ok('癒しの風鈴: HPが減らなければ2%回復',P.hp==58,P.hp);G.turn=5;const e0=val(CFG.en);start();ok('アプリング: 6ターン目+1',G.en==e0+1,G.en)}
 bt(['B'],['banana']);{CRS.ex.t='b';P.hp=50;G.es[0].dead=1;G.over='勝利!';courseEnd();ok('圧縮バナナ: 戦闘終了時、減っている分の10%',CRS.hp==(T.obsid?50+rd((maxHp()-50)*.1):70),CRS.hp)}
 
 return out}],
['戦闘の通し',async(pt,pn)=>{const out=[];const ok=(n,c,x)=>out.push((c?'OK  ':'NG  ')+n+(x!==undefined&&!c?' → '+JSON.stringify(x):''));
 FX.speed=Object.keys(FX.sc).find(k=>!FX.sc[k])||FX.speed;

 FX.speed=Object.keys(FX.sc).find(k=>!FX.sc[k])||FX.speed;
 // auto-answer prompts
 window.tpCard=async(m,a,c)=>a.length?0:null;window.tpEnemy=async()=>alive()[0];window.choose=async(m,o)=>o[0]&&o[0].v;window.pair2=async()=> 'x';
 const wait=async()=>{for(let i=0;i<400&&busy;i++)await new Promise(r=>setTimeout(r,5))};
 const all=NR.filter(r=>!r.tut).map(r=>r.id);let n=0,bad=[];
 // ポン 7ターン目
 if(!pt){expStart();CRS.ex.t='b';nrGet('pon','t');FIGHT.t={n:'t',es:['A']};init('t');for(let t=1;t<7;t++){A('e');await wait()}ok('ポン: 7ターン目は自動で敵ターンへ(8ターン目になる)',G.turn==8,G.turn)}
 for(const id of Object.keys(ENEMY).filter(k=>!ENEMY[k].tut&&k!='A').filter((_,i)=>i%pn==pt)){expStart();CRS.ex.t=ENEMY[id].boss?'boss':'b';CRS.deck.push(mk('thunderUp',1),mk('rain',0),mk('flameEdge',0),mk('chain',0),mk('lbolt',0),mk('brace',0),mk('discard',0),mk('wit',0),mk('moon',0));all.forEach(x=>nrGet(x,'t'));
  FIGHT.t={n:'t',es:[id]};try{init('t');for(let k=0;k<40&&!G.over;k++){const r=Math.random();if(r<.15)A('e');else if(r<.25)A('t',rand()*val(CFG.cols)|0,'h');else if(r<.35&&Z.hand.length)A('h',0);else if(r<.4)A('x');else A('t',rand()*val(CFG.cols)|0);await wait();
   const h=document.getElementById('app').innerHTML;if(/undefined|NaN/.test(h.replace(/data-[a-z]+="[^"]*"/g,''))){bad.push(id+':'+(h.match(/.{30}(undefined|NaN).{30}/)||[''])[0]);break}}n++}catch(e){bad.push(id+' '+e.message)}}
 ok('全ナチュリファクト所持で全敵と戦闘('+n+'種)',!bad.length,bad.slice(0,5));
 if(pt)return out;
 // status panel
 try{stOpen&&stOpen();stGo&&stGo(1);ok('状況パネル(持ち物タブ)が開ける',/オフェンス \d+回/.test(document.body.innerHTML))}catch(e){ok('状況パネル '+e.message,false)}
 // dex & shop & reward text
 try{CRS.ex.t='shop';CRS.shop=null;nextStage();ok('ボタマーチャ画面',/ボタマーチャ/.test(document.getElementById('app').innerHTML))}catch(e){ok('ボタマーチャ '+e.message,false)}
 
 return out},4],
['チュートリアル・セーブ',async()=>{const out=[];const ok=(n,c,x)=>out.push((c?'OK  ':'NG  ')+n+(x!==undefined&&!c?' → '+JSON.stringify(x):''));
 FX.speed=Object.keys(FX.sc).find(k=>!FX.sc[k])||FX.speed;

 tutStart();ok('チュートリアル1戦目',!!G&&G.es.length>0);G.es.forEach(e=>{e.hp=0;e.dead=1});G.over='勝利!';courseEnd();tutNext();ok('2戦目',CRS.tut==1);G.es.forEach(e=>{e.hp=0;e.dead=1});G.over='勝利!';courseEnd();if(G.tp)tutPick(0);if(G.tq){const id=G.tq[0];tutPickNr(0);ok('ナチュリファクト3択',hasNR(id),id)}
 home();
 // save/load rename
 expStart();CRS.nr=['wakizashi'];const t=saveText();loadText(t);ok('古いセーブのスーパー脇差→枝木の斧',CRS&&CRS.nr[0]=='axe',CRS&&CRS.nr);
 
 return out}],
['追加の3択',async()=>{const out=[];const ok=(n,c,x)=>out.push((c?'OK  ':'NG  ')+n+(x!==undefined&&!c?' → '+JSON.stringify(x):''));
 FX.speed=Object.keys(FX.sc).find(k=>!FX.sc[k])||FX.speed;

 expStart();CRS.ex.t='b';{const N=20000,sl={nr:0,up:0,fr:0};let dup=0;for(let i=0;i<N;i++){const o=mkRew2();o.forEach(x=>sl[x.t]++);if(new Set(o.map(x=>x.key)).size!=o.length)dup++}
  ok('追加の3択: 1枠ごとの割合(ナチュリファクト85・イースト菌15・強化なし)',sl.up==0&&Math.abs(sl.nr/N/3-.85)<.03&&Math.abs(sl.fr/N/3-.15)<.03,[sl.nr/N/3,sl.up/N/3,sl.fr/N/3]);ok('追加の3択: 同じものが重ならない',!dup)}
 {let el=0;for(let i=0;i<100;i++){FIGHT.t={n:'t',es:['sw']};CRS.ex.t='sw';init('t');G.es.forEach(e=>e.dead=1);G.over='勝利!';courseEnd();pickRew(-1);if(G.rew2)el++}ok('中ボス戦のあとは追加の3択が必ず出る',el==100,el)}

 return out}],
['育成',async()=>{const out=[];const ok=(n,c,x)=>out.push((c?'OK  ':'NG  ')+n+(x!==undefined&&!c?' → '+JSON.stringify(x):''));
 const g=grOf(0);g.lv=5;g.ns.atk=2;grApply(0);const a5=val(CH[0].atk);g.lv=10;grApply(0);const a10=val(CH[0].atk);
 ok('NP強化: 倍率=1+coef×使ったNP÷30',Math.abs(grSpec(0,'atk')-(1+val(GR.coef)*2/30))<1e-9,grSpec(0,'atk'));
 ok('レベル上限30。NP1点で+1%、30点で1.3倍',(T.obsid?grTop()==30&&grCap()==29:grCap()==30)&&Math.abs(grSpec(0,'atk',1)-1.01)<1e-9&&Math.abs(grSpec(0,'atk',30)-1.3)<1e-9,[grCap(),grSpec(0,'atk',1),grSpec(0,'atk',30)]);
 ok('必要XPは増え続ける・合計',GR.lvCost.every((v,i)=>i==0||v>=GR.lvCost[i-1])&&GR.lvCost.reduce((a,b)=>a+b,0)==(T.obsid?327600:78100),GR.lvCost.reduce((a,b)=>a+b,0));
 ok('レベルを上げると1Lvにつき得るNPは1',grNpAll(0,10)==10&&val(GR.npLv)==1,grNpAll(0,10));
 ok('NP強化: レベルを上げても倍率は変わらず、ステータスは上がる',a10>a5&&grSpec(0,'atk')==1+val(GR.coef)*val(GR.npVal)*2/grNmax(),[a5,a10]);
 g.lv=0;g.ns.atk=0;grApply(0);
 if(T.obsid){ok('Lv1から始まり、10000XPでLv6',GR.lvCost.slice(0,5).reduce((a,b)=>a+b,0)==10000&&(g.lv=0,grLv(0)==1));g.lv=30;g.ns.hp=20;g.ns.atk=10;ok('前の上限まで上げたセーブは、Lv30になりNPも合う',grLv(0)==30&&grNp(0)==0&&grLvCost(0)==null&&g.ns.hp==20,[g,grNp(0)]);g.lv=0;g.ns.hp=g.ns.atk=0;GR.xp=10000;for(let k=0;k<9;k++)grLvUp(0);ok('画面のレベルは1多い',grLv(0)==6&&GR.xp==0&&/Lv 6</.test(document.getElementById('app').innerHTML)&&/\/ 30</.test(document.getElementById('app').innerHTML),[grLv(0),GR.xp]);g.lv=0;g.ns.hp=g.ns.atk=0;GR.xp=0;grApply(0)}
 const own=Object.keys(T).find(id=>grOwn(id)&&!T[id].npc&&!(T[id].lab||[]).includes('レア')),com=Object.keys(T).find(id=>!grOwn(id)&&!T[id].npc&&!(T[id].lab||[]).includes('レア')&&grRar(id)=='common'),rare=Object.keys(T).find(id=>!grOwn(id)&&!T[id].npc&&grRar(id)=='rare');
 ok('カード強化の必要NP: コモン2から+1ずつ',[0,1,2,3,4].map(n=>{grOf(0).cl={x:n};return grCdCost(0,com)}).join()=='2,3,4,5,6',com);
 ok('カード強化の必要NP: レアはコモン+1',rare?[0,1].map(n=>{grOf(0).cl={x:n};return grCdCost(0,rare)}).join()=='3,4':true,rare);
 ok('カード強化の必要NP: 専用カードは全段階で+1',[0,1,2,3,4].map(n=>{grOf(0).cl={x:n};return grCdCost(0,own)}).join()=='3,4,5,6,7',own);
 grOf(0).cl={};
 ok('古い方式のセーブは、振り分けを戻してNPが返る',(()=>{UNITS[0].gr={lv:4,ns:{hp:3,atk:3,def:0},cl:{poke:1},cc:{},cs:2};const q=grOf(0);return q.ns.atk==0&&q.cs==0&&grNp(0)==4&&q.lv==4})());
 UNITS[0].gr=null;
 expStart();CRS.xp=100;CRS.box=[];const x0=GR.xp;G={over:'敗北…'};xpLose();ok('負けてもXPは減らない',GR.xp==x0+100&&!/仲間/.test(G.over),[GR.xp-x0]);
 expStart();CRS.xp=100;CRS.box=[{id:'x'}];G={over:'敗北…'};xpLose();ok('負けるとスカウトした仲間は連れ帰れない(案内を出す)',/仲間/.test(G.over)&&(CRS.box||[]).length==1);
 return out}],
['ガチャ・装備',async()=>{const out=[];const ok=(n,c,x)=>out.push((c?'OK  ':'NG  ')+n+(x!==undefined&&!c?' → '+JSON.stringify(x):''));
 FX.speed=Object.keys(FX.sc).find(k=>!FX.sc[k])||FX.speed;
 const app=()=>document.getElementById('app').innerHTML.replace(/<wbr>/g,''),AR=T.houshi?'aRei':'dmA1',all=NR.filter(r=>!r.tut&&!r.arch&&!(r.cond&&r.cond.ri)).map(r=>r.id);   // AR=アーキの1つ(おまかせ版は中身がある)

 ok('通常プール=ダミーと理術以外の全ナチュリファクト',GACHA.pool.norm.map(x=>x.id).join()==all.join()&&all.includes('whetstone')&&!all.includes('tutDummy'),all.length);
 ok('提供割合の合計が100%',Math.abs(gItems().reduce((a,x)=>a+gRate(x),0)-100)<1e-9);
 const N=30000,m={},k={norm:0,arch:0};for(let i=0;i<N;i++){const r=gachaOnce();k[r.k]++;m[r.id]=(m[r.id]||0)+1}
 ok('排出率: 通常70% アーキ30%',Math.abs(k.norm/N-.7)<.015,k);ok('全種類が出る・被りは個数が増える',gItems().every(x=>m[x.id]>1&&OWN[x.id]==m[x.id]),m);
 GEM.n=99;gachaRoll(10);ok('ジェム不足では回せない',GEM.n==99&&!GRES);GEM.n=100;gachaRoll(10);ok('10連',GEM.n==0&&GRES.length==10);
 gSee('whetstone','p');ok('ガチャ画面で説明が開く',app().includes(NR.find(r=>r.id=='whetstone').d));
 ok('装備枠: 通常3・アーキ2',EQ.norm.length==3&&EQ.arch.length==2);
 natuOpen();natuTap('papiyo');natuSlot('arch',0);ok('通常はアーキ枠に入らない',!EQ.arch[0]);natuSlot('norm',0);natuTap(AR);natuSlot('norm',1);ok('アーキは通常枠に入らない',!EQ.norm[1]);natuSlot('arch',1);natuTap('condenser');natuSlot('norm',2);
 ok('装備できた',eqAll().join()=='papiyo,condenser,'+AR,EQ);
 expStart();ok('遠征の最初から持っている(アーキのダミーは効果なし)',CRS.nr.join()=='papiyo,condenser'+(T.houshi?',aRei':''),CRS.nr);ok('装備中のものは報酬に出ない',!nrPool().some(r=>r.id=='papiyo'));
 const t=saveText();EQ=newEq();ok('セーブで装備が残る',loadText(t)&&eqAll().join()=='papiyo,condenser,'+AR);
 const o=JSON.parse(t);delete o.eq;o.own={dmN1:3,cat:1};ok('古いセーブ: 装備は空・昔のダミーは消える',loadAll(o)&&!eqAll().length&&Object.keys(OWN).join()=='cat',OWN);
 CRS.ex.t='b';CRS.nr=[];CRS=null;OWN.papiyo=1;natuTap('papiyo');natuSlot('norm',1);expStart();CRS.ex.t='b';FIGHT.t={n:'t',es:['B']};init('t');ok('装備の効果が戦闘で出る(蝶霊パピヨ バリア60)',P.bl==60,P.bl);G=null;
 courseStart();ok('コースでも装備が効く',hasNR('papiyo')&&P.bl==60,P.bl);G=null;
 home();init('B');ok('ステージでも装備が効く(蝶霊パピヨ バリア60)',!CRS&&hasNR('papiyo')&&P.bl==60,P.bl);
 const setEq=(...a)=>{home();EQ=newEq();a.forEach((id,i)=>{OWN[id]=1;EQ.norm[i]=id})};
 setEq();init('B');const n0=amt(mk('poke',0)),o0=mk('thunderUp',1).ops.length;ok('ステージ: 装備なしならバリア0',P.bl==0&&!STG.nr.length);
 setEq('axe','condenser','pile');init('B');ok('ステージ: カードの威力と追加効果',amt(mk('poke',0))>n0&&Z.deck.concat(Z.lane.flat()).filter(c=>c.id=='thunderUp').every(c=>c.ops.length>o0)&&mk('thunderUp',1).ops.length>o0);
 G.en=9;await useCard(mk('poke',0));ok('ステージ: 回数を数えて「あと〇」に出る',STG.nrc['pile:0']==1&&/あと24/.test(uiNR())&&/オフェンス 1回/.test(uiNR()),uiNR());
 init('B');ok('ステージ: 回数は戦闘ごとに0から',!STG.nrc['pile:0']);home();ok('ホームに戻ると持ち物は消える',!nh()&&!hasNR('axe'));
 const bad=[];for(const id of NR.filter(r=>!r.tut).map(r=>r.id)){for(const f of ['B','sw','boss']){try{setEq(id);init(f);for(let t=0;t<8&&!G.over;t++){P.hp=maxHp();for(const k of ['poke','dfS','rain','thunderUp','flameEdge','chain']){G.en=9;if(!G.over)await useCard(mk(k,0))}if(!G.over)await endTurn();if(/undefined|NaN/.test(app()+uiNR()))bad.push(id+':'+f+':表示')}if(!G.over){alive().forEach(e=>recv(e,99999))}await new Promise(r=>setTimeout(r))}catch(e){bad.push(id+':'+f+':'+e.message)}}}
 ok('ステージ: 全種類を1つずつ装備して3種の敵と戦ってもエラーなし',!bad.length,bad.slice(0,5));
 setEq('papiyo');
 natuTap('papiyo');ok('装備中をタップで外れる',!eqAll().length);teamUI();itemsUI();gachaUI();ok('画面に undefined なし',!/undefined|NaN/.test(app()));
 return out}],
['イベント',async()=>{const out=[];const ok=(n,c,x)=>out.push((c?'OK  ':'NG  ')+n+(x!==undefined&&!c?' → '+JSON.stringify(x):''));
 FX.speed=Object.keys(FX.sc).find(k=>!FX.sc[k])||FX.speed;const app=()=>document.getElementById('app').innerHTML.replace(/<wbr>/g,'');
 const go=id=>{expStart();exEnter(0);CRS.ex.t='ev';const e={id};EVT[id].op.forEach(o=>{const f=EVFX[o.fx];if(f&&f.init)f.init(e,o)});CRS.ev=e;evUI()},bt=t=>[...document.querySelectorAll('#app button')].find(b=>b.textContent.includes(t)),onMap=()=>CRS.ex.scr=='map'&&!CRS.ev;
 const NW=!!T.obsid,EN=T.houshi?14:NW?7:6,DU=NW?'junk':'dust',DN=T[DU].n;ok('イベントの数',Object.keys(EVT).length==EN);
 {expStart();CRS.ex.t='ev';const a=[];for(let i=0;i<EN;i++){nextStage();a.push(CRS.ev.id);if(/undefined|NaN|\{/.test(app().replace(/style="[^"]*"/g,'')))a.push('表示NG');CRS.ev=null}ok('遠征の中で、全種類を1回ずつ見てから2周目になる',new Set(a).size==EN&&a.length==EN,a)}
 const M=()=>maxHp();
 go('slimeCave');{const h=CRS.hp,c=Math.round(M()*.15);bt('イースト菌を1つ選んで').click();ok('粘菌窟: 4種から選べる・選ぶまでHPは減らない',CRS.ev.pick.list.length==4&&CRS.hp==h);bt('戻る').click();bt('イースト菌を1つ選んで').click();bt('攻撃力のイースト菌').click();ok('粘菌窟: HP15%を失ってイースト菌',CRS.hp==h-c&&CRS.fr.atk==1,[h,CRS.hp]);bt('進む').click();ok('終わるとマップへ',onMap())}
 go('slimeCave');CRS.hp=Math.round(M()*.15);evUI();ok('粘菌窟: HPが足りないと選べない(死なない)',bt('イースト菌を1つ').disabled);bt('去る').click();ok('去るとマップへ',onMap());
 go('depot');bt('養貨').click();ok('集積所: 養貨22',CRS.coin==22+(NW?50:0),CRS.coin);
 go('depot');{const n=CRS.deck.length;bt('ナチュリファクト').click();ok('集積所: ナチュリファクト1つと'+DN+'2枚',CRS.nr.length==1&&CRS.deck.length==n+2&&CRS.deck.filter(c=>c.id==DU).length==2);if(!NW)ok('ほこり=デブリと名前だけ違う',T.dust.n=='ほこり'&&Object.keys(T.junk).every(k=>k=='n'||JSON.stringify(T.junk[k])==JSON.stringify(T.dust[k])));
  ok('状況のデッキに'+DN+'が出る',/その他/.test(uiDeck())&&uiDeck().includes(DN+'×2'));bt('進む').click();const t=saveText();ok(DN+'入りでもセーブできる',loadText(t)&&CRS.deck.filter(c=>c.id==DU).length==2);CRS.ex.t='b';FIGHT.t={n:'t',es:['B']};init('t');const d=[...Z.deck,...Z.lane.flat()].find(c=>c.id==DU);G.en=9;render();await useCard(d);toUsed(d);ok(DN+'を使うと消滅',d.z=='gone');G=null}
 go('grind');{const p=()=>CRS.deck.filter(c=>c.id=='pokeP').length;bt('強化').click();bt('通常攻撃').click();const n0=p();document.querySelectorAll('#ovUp button')[0].click();ok('研ぎ場: 確認でやめると、まだ選べる',n0==0&&p()==0&&!!CRS.ev.pick);bt('通常攻撃').click();document.querySelectorAll('#ovUp button')[1].click();ok('研ぎ場: 強化',p()==2,p())}
 go('grind');{const n=CRS.deck.length,r=rmCost();bt('除去').click();CRS.ev.pick.on(0);document.querySelectorAll('#ovRm button')[1].click();ok('研ぎ場: 1枚除去・ボタマーチャの値段はそのまま',CRS.deck.length==n-1&&rmCost()==r)}
 go('portal');CRS.ev.es=['sw'];evUI();ok('ポータル: 敵の名前が見える',/メイシアコウ/.test(app()));bt('中ボスと戦って').click();ok('ポータル: 中ボス戦になる',G&&G.kind=='elite'&&stT()=='sw');G.es.forEach(e=>{e.hp=0;e.dead=1});G.over='勝利!';courseEnd();ok('ポータル: 報酬が出る',!!G.rew);pickRew(-1);ok('ポータル: 追加の3択も出る(中ボスと同じ)',!!G.rew2);pickRew2(-1);scDone();ok('ポータル: 終わるとマップへ',onMap());
 go('portal');CRS.ex.L=2;CRS.ev=null;{const S=new Set();for(let i=0;i<30;i++){const e={};EVFX.elite.init(e);S.add(e.es[0])}ok('2層のポータルは2層の中ボス',[...S].sort().join()==(T.houshi?'SU,party,taiko':'SU,party'),[...S])}
 go('tv');{const c=CRS.ev.card,n=CRS.deck.length;ok('テレビ: 渡すカードの名前が出る',app().includes(T[c.id].n+'を1枚渡して'));bt('渡して').click();const L=CRS.ev.pick.list.length;ok('テレビ: 渡したカードが減って、レアの選択',!CRS.deck.includes(c)&&CRS.deck.length==n-1&&L>=1&&L<=3,L);out.push('OK  (初期の編成で出るレアの数 '+rewSets(true).length+')');CRS.ev.pick.on(0);ok('テレビ: レア枠(RPOOL)のカードを得た',RPOOL.some(r=>r.id==CRS.deck[CRS.deck.length-1].id))}
 go('tv');bt('断る').click();ok('テレビ: 断るとマップへ',onMap());
 go('spring');{CRS.hp=100;evUI();const m=M();bt('回復').click();ok('湧き水: HP15%回復',CRS.hp==100+Math.round(m*.15),CRS.hp)}
 go('spring');{const m=M(),h=CRS.hp;bt('最大HP').click();ok('湧き水: 最大HP+5%・今のHPも同じだけ',M()==m+Math.round(m*.05)&&CRS.hp==h+M()-m,[m,M()]);const m1=M();bt('進む').click();const t=saveText();loadText(t);ok('最大HPはセーブに残り、遠征が終わると戻る',M()==m1);home();ok('ホームで元の最大HP',M()==m)}
 return out}],
['フェレア四兄弟',async()=>{const out=[];const ok=(n,c,x)=>out.push((c?'OK  ':'NG  ')+n+(x!==undefined&&!c?' → '+JSON.stringify(x):''));
 FX.speed=Object.keys(FX.sc).find(k=>!FX.sc[k])||FX.speed;const app=()=>document.getElementById('app').innerHTML.replace(/<wbr>/g,''),by=id=>G.es.find(e=>e.id==id),go=()=>{home();init('ferea')},only=(id,n)=>{G.es.forEach(e=>e.act={n:'x',ops:[]});by(id).act=by(id).acts.find(a=>a.n==n)};
 {expStart();const m={};let N=2000;for(let i=0;i<N;i++){const k=spotEs('sw',1).join();m[k]=(m[k]||0)+1}ok('1層の中ボス: メイシアコウ・四兄弟・砲塔が同じ確率',Object.keys(m).length==(T.houshi?4:3)&&Object.values(m).every(v=>Math.abs(v/N-1/(T.houshi?4:3))<.05)&&!!m['fSora,fRiku,fUmi,fKaze']&&!!m['panel10,turret'],m);
  const S=new Set();for(let i=0;i<200;i++)S.add(spotEs('sw',2).join());ok('2層の中ボスはそのまま',[...S].sort().join()==(T.houshi?'SU,party,taiko,fuega,mokkin,shiki':'SU,party'),[...S])}
 go();ok('ステージで4体',G.es.map(e=>e.n).join()=='空フェレア,陸フェレア,海フェレア,風フェレア');ok('HP・攻撃力・防御力',G.es.map(e=>[e.hp,val(e.atk),val(e.def)].join('/')).join()=='30/190/410,25/315/220,35/100/20,400/300/300');
 ok('部下だけに被ダメージ減少Lv8を12ターン',G.es.map(e=>((e.st.lv||{}).dred||[]).map(x=>x.L+'x'+x.t).join()).join('|')=='8x12|8x12|8x12|');ok('中ボス戦・中ボスの印は風だけ・強さ点14',G.kind=='elite'&&G.es.filter(e=>e.elite).map(e=>e.id).join()=='fKaze'&&G.pts==14,G.pts);
 {const h=by('fSora').hp;recv(by('fSora'),50);ok('部下への50ダメージは10',by('fSora').hp==h-10,by('fSora').hp)}
 only('fSora','全体防御');render();ok('予告に「全体に」',/全体にバリアを張る \+41/.test(app()));await endTurn();ok('全体防御: 4体ともバリア41が残る',G.es.every(e=>e.bl==41),G.es.map(e=>e.bl));only('fSora','攻撃');await endTurn();ok('次の敵ターンでバリアは消える',G.es.every(e=>e.bl==0));
 go();only('fRiku','ラッシュ');render();P.bl=0;{const h=P.hp;await endTurn();ok('ラッシュ: 5×10',h-P.hp==50,h-P.hp)}
 go();only('fUmi','幻惑');await endTurn();const g=Z.disc.filter(c=>c.id=='genwaku');ok('幻惑を捨て札に2枚(反動が残っている)',g.length==2&&g.every(c=>c.en.includes('recoil20k')&&c.en.includes('vanish')),g.map(c=>c.en));{const c=g[0],h=P.hp;P.bl=5;move(c,'deck');move(c,'lane',0);toUsed(c);await useCard(c);ok('幻惑を使うと20ダメージ・消滅(バリア5で防いで15)',h-P.hp==15&&P.bl==0&&c.z=='gone',[h-P.hp,c.z])}ok('幻惑の説明',/反動20/.test(fx(g[1]))&&/消滅/.test(fx(g[1])),fx(g[1]));
 go();only('fUmi','妨害');await endTurn();ok('妨害: 弱化Lv2を1ターン',lvTop(P,'down')==2);G.es.forEach(e=>{e.act={n:'x',ops:[]}});await endTurn();ok('1ターンで切れる',lvTop(P,'down')==0);
 go();recv(by('fRiku'),9999);ok('部下が倒れても、ほかは残る',alive().length==3);recv(by('fKaze'),9999);ok('風が倒れると全員倒れる',!alive().length&&DEX.enemy.fSora.n.kill>=1,alive().map(e=>e.n));
 {expStart();CRS.ex.t='sw';const T0=()=>G.es[3].acts.map(a=>val(a.pw)).join();fight(['ferea']);ok('風の威力 100・60・70・110',T0()=='100,60,70,110');ok('スカウトは風だけ',scCand().map(c=>c.id).join()=='fKaze',scCand().map(c=>c.id));recv(by('fKaze'),9999);G.over='勝利!';courseEnd();ok('養貨の基本は42',G.cn==42,G.cn);render();ok('画面に undefined なし',!/undefined|NaN/.test(app()));G=null}
 go();{const c={};G.es.forEach(e=>{e.bag=null});for(let i=0;i<40;i++){roll();G.es.forEach(e=>{const k=e.id+e.act.n+(e.act.pw?val(e.act.pw):'');c[k]=(c[k]||0)+1})}ok('袋: 空は3対1、陸・風は均等',c['fSora攻撃100']==30&&c['fSora全体防御']==10&&['fRiku攻撃100','fRiku攻撃小70','fRiku怠け攻撃30','fRikuラッシュ15','fKaze攻撃100','fKaze攻撃60','fKaze攻撃70','fKaze攻撃110'].every(k=>c[k]==10),c)}
 return out}],
['鉄鎖ヘッドとベアトラテール',async()=>{const out=[];const ok=(n,c,x)=>out.push((c?'OK  ':'NG  ')+n+(x!==undefined&&!c?' → '+JSON.stringify(x):''));
 FX.speed=Object.keys(FX.sc).find(k=>!FX.sc[k])||FX.speed;const app=()=>document.getElementById('app').innerHTML.replace(/<wbr>/g,''),by=id=>G.es.find(e=>e.id==id),go=()=>{home();init('chain')},hit=async b=>{P.hp=maxHp();P.bl=b;const h=P.hp;await endTurn();return h-P.hp};
 {expStart();const m={};for(let i=0;i<1000;i++){const k=exEnc(()=>'B',1,'f').join();m[k]=(m[k]||0)+1}ok('1層前半に7組が同じくらい出る',Object.keys(m).length==(T.houshi?9:7)&&Object.values(m).every(v=>v>(T.houshi?70:90)&&v<200),m);ok('後半には出ない',!Array.from({length:300},()=>exEnc(()=>'B',1,'b').join()).some(k=>/tessa/.test(k)))}
 go();ok('ステータス・強さ点8・雑魚戦',G.es.map(e=>[e.hp,val(e.atk),val(e.def)].join('/')).join()==(T.obsid?'100/360/100,110/170/150':'100/325/100,110/140/150')&&G.pts==8&&G.kind=='normal',G.pts);const [a1,b1]=T.obsid?[36,6]:[33,5];
 ok('予告の数字',app().includes('ダメージ '+a1)&&app().includes('ダメージ '+b1+'×3'));ok('バリアなし: 2体分',await hit(0)==a1+b1*3);ok('防げなければ行動不能にならない',!by('tessa').sk);
 ok('1足りないと止まらない',(await hit(a1-1))==b1*3+1&&!by('tessa').sk);const d=await hit(a1);render();ok('完全に防ぐと、次のターン行動不能',d==b1*3&&by('tessa').sk==1&&/行動不能/.test(app()),d);ok('行動不能のターンはもう1体だけ',await hit(0)==b1*3);ok('その次はまた攻撃',await hit(0)==a1+b1*3);
 go();P.bl=0;(P.pb=P.pb||[]).push({n:100,t:9});await endTurn();ok('持続バリアで防いでも止まる',by('tessa').sk==1);
 go();lvAdd(P,'dred',10,5);await hit(0);ok('軽減で0になっただけでは止まらない',!by('tessa').sk);
 go();const D=mk('dfS',0),K=mk('poke',0);ok('ウスノロ: 防御は2・攻撃は1',cost('take',D)==2&&cost('take',K)==1);ok('カード面のコストも+1・状態に出る',/防御<\/b> <b class="bad">2E/.test(clF(D))&&/ウスノロ\(残X\)/.test(app())&&/ウスノロ/.test(uiBuff()),clF(D));
 ok('報酬などの画面のコストはそのまま',/防御<\/b> 1E/.test(cl(D)),cl(D));for(let i=0;i<4;i++){P.hp=maxHp();await endTurn()}ok('何ターンたっても続く',cost('take',D)==2);P.st.disc=2;ok('取得コスト-2と合わせて0',cost('take',D)==0);P.st.disc=0;
 {const c=mk('dfS',0);c.z='lane';c.col=0;Z.lane[0][0]=c;G.en=6;await take(0,'u');ok('スタミナを2払う',G.en==4,G.en)}
 recv(by('tessa'),9999);ok('鉄鎖を倒しても続く',cost('take',D)==2);recv(by('beatra'),9999);ok('ベアトラを倒すとすぐ消える',cost('take',D)==1&&!slowOn());
 expStart();CRS.ex.t='b';fight(['chain']);ok('スカウトは2体とも・味方版の数値',scCand().map(c=>c.id).join()=='tessa,beatra'&&SCSP.tessa.atk==210&&SCSP.beatra.def==150);render();ok('画面に undefined なし',!/undefined|NaN/.test(app()));
 init('B');ok('次の戦闘に残らない',cost('take',D)==1);
 return out}],
['双子・胞散師と弟茸',async()=>{const out=[];const ok=(n,c,x)=>out.push((c?'OK  ':'NG  ')+n+(x!==undefined&&!c?' → '+JSON.stringify(x):''));
 FX.speed=Object.keys(FX.sc).find(k=>!FX.sc[k])||FX.speed;const app=()=>document.getElementById('app').innerHTML.replace(/<wbr>/g,''),go=k=>{home();init(k)},hit=async()=>{P.hp=maxHp();P.bl=0;const h=P.hp;await endTurn();return h-P.hp},st=()=>G.es.map(e=>[e.hp,val(e.atk),val(e.def)].join('/')).join();
 const NW=!!T.obsid,tw=NW?53:48,tw6=NW?85:77,ot=NW?27:24;go('twins');ok('双子: ステータス・強さ点8',st()==(NW?'155/530/200,155/530/200':'155/480/200,155/480/200')&&G.pts==8);const a=[];for(let i=0;i<6;i++){a.push(G.es.map(e=>e.act.n).join('-'));const d=await hit();if(d!=tw)a.push('dmg'+d)}
 ok('双子: 毎ターン入れ替わって攻撃',new Set(a).size==2&&a.every((x,i)=>/攻撃/.test(x)&&/防御/.test(x)&&(!i||x!=a[i-1])),a);ok('双子: 防御した方だけバリア20',G.es.map(e=>e.bl).sort().join()=='0,20',G.es.map(e=>e.bl));
 recv(G.es[0],9999);render();ok('双子: 残りが増強60%(残∞)',(NB?/増強60%\(残∞\)/:/Lv6増強\(残∞\)/).test(app()),lvTxts(G.es[1]));await hit();const b=[];for(let i=0;i<5;i++)b.push(await hit());ok('双子: 残りは毎ターン1.6倍',b.every(x=>x==tw6),b);render();ok('増強は切れない',lvTop(G.es[1],'up')==6);
 go('twins');recv(G.es[1],9999);await hit();ok('双子: どちらが残っても同じ',await hit()==tw6);go('twins');G.es.slice().forEach(e=>recv(e,9999));ok('双子: 同時に倒しても終わる',!alive().length);
 go('spore');const [m,t]=G.es;ok('胞散師・弟茸: ステータス・強さ点8',st()==(NW?'220/235/200,150/265/100':'220/215/200,150/240/100')&&G.pts==8);m.act={n:'x',ops:[]};m.acts=[m.act];m.bag=null;m.hp=160;
 ok('弟茸: 1ターン目は攻撃',await hit()==ot&&m.hp==160);render();ok('予告「胞散師を30回復」',/胞散師を30回復/.test(app()));ok('弟茸: 2ターン目は30回復',await hit()==0&&m.hp==190,m.hp);await hit();m.hp=210;await hit();ok('最大HPを超えない',m.hp==220,m.hp);
 go('spore');recv(G.es[0],9999);const c=[];for(let i=0;i<5;i++)c.push(await hit());ok('胞散師が倒れたら、弟茸は攻撃だけ',c.every(x=>x==ot),c);
 go('spore');await hit();recv(G.es[0],9999);await hit();ok('回復の予告中に倒しても、次から攻撃だけ',(await hit())==ot&&(await hit())==ot);
 go('spore');{const q=G.es[0];q.act=q.acts[1];await endTurn();ok('胞子: 妨害カード2枚を捨て札に',Z.disc.filter(c=>c.id==(NW?'junk':'dust')).length==2)}
 go('cult');{const r=[];for(let i=0;i<6;i++){P.hp=maxHp();r.push(await hit())}ok('エクストリー: HP290・最大で止まる',G.es[0].mhp==290&&r.join()==(NW?'21,37,53,68,84,84':'19,38,57,76,76,76'),r);render();ok('止まったら「最大」と出る',/ハイ・ヴォルテージ\(最大\)/.test(app()))}
 go('B');ok('ケチャラガー: 36ダメージ',await hit()==36*G.es.length);go('spore');G.es.forEach((e,i)=>{e.act=i?{n:'x',ops:[]}:e.acts[0]});ok('胞散師: 攻撃',await hit()==(NW?24:22));
 go('slime');recv(G.es[0],9999);while(G.q.length){const d=G.q.shift();OPS[d[0]]({},...d.slice(1))}ok('サイボート・selles: HP75が3体',alive().length==3&&alive().every(e=>e.hp==75&&pow(e.atk,V(100))==(NW?28:25)),alive().map(e=>[e.id,e.hp]));
 {expStart();CRS.ex.t='b';fight(['twins']);ok('スカウト: 双子は1候補',scCand().map(c=>c.id).join()=='twin');fight(['spore']);ok('スカウト: 胞散師と弟茸',scCand().map(c=>c.id).join()=='hosan,otake');render();ok('画面に undefined なし',!/undefined|NaN|\[2\]/.test(app()))}
 return out}],
['十文字パネルと二曹砲塔',async()=>{const out=[];const ok=(n,c,x)=>out.push((c?'OK  ':'NG  ')+n+(x!==undefined&&!c?' → '+JSON.stringify(x):''));
 FX.speed=Object.keys(FX.sc).find(k=>!FX.sc[k])||FX.speed;const app=()=>document.getElementById('app').innerHTML.replace(/<wbr>/g,''),by=id=>G.es.find(e=>e.id==id),go=()=>{home();init('houto')};
 const drain=()=>{while(G.q.length){const d=G.q.shift();OPS[d[0]]({},...d.slice(1))}},act=async(t,i,m)=>{A(t,i,m);for(let k=0;k<200&&busy;k++)await new Promise(r=>setTimeout(r,1))};
 const put=(id,j=0)=>{const c=mk(id,0),o=Z.lane[j][0];if(o)move(o,'disc');move(c,'lane',j);const L=Z.lane[j];L.unshift(L.splice(L.indexOf(c),1)[0]);return c},hitOn=async(e,id)=>{put(id);G.en=6;PRE=e;await act('t',0,'u')};
 ok('セットのIDが敵のIDと重ならない',Object.keys(FSET).every(k=>!ENEMY[k]));
 {expStart();CRS.ex.t='b';const bad=[...EXP.enc[1].f,...EXP.enc[1].b].filter(g=>{fight([...g]);return G.es.length!=g.length});ok('遠征の1層: どの組も、表のとおりの体数で出る(双子は2体)',!bad.length,bad);
  ok('通常の敵スポットには出ない',!['f','b'].some(h=>Array.from({length:300},()=>exEnc(()=>'B',1,h).join()).some(k=>/turret/.test(k))))}
 go();let t=by('turret'),p=by('panel10');ok('ステータス・強さ点13・中ボス戦',t.hp==500&&val(t.atk)==900&&val(t.def)==100&&G.pts==13&&G.kind=='elite',G.pts);ok('最初は制圧モード',t.md=='seiatsu'&&/制圧モード/.test(app())&&/ギミック/.test(app())&&!/HP 0\/0/.test(app()));
 ok('制圧: 63と90',t.acts.slice(0,2).map(a=>eatk(t,a)).join()=='63,90');await hitOn(t,'poke');ok('制圧: 通常攻撃15がそのまま入る',t.hp==485&&t.md=='seiatsu',t.hp);
 await hitOn(p,'poke');ok('パネルに攻撃 → 堅持モード',t.md=='kenji'&&!p.dead&&t.hp==485&&/堅持モードになった/.test(G.msg),[t.md,G.msg]);ok('画面: 障壁12(残X)・切り替え済み',/障壁12\(残X\)/.test(app())&&/切り替え済み/.test(app()));ok('堅持: 25と36',t.acts.slice(0,2).map(a=>eatk(t,a)).join()=='25,36');
 await hitOn(t,'poke');ok('堅持: 15は3になる',t.hp==482,t.hp);await hitOn(p,'poke');ok('同じターンの2回目は切り替わらない',t.md=='kenji');
 {const h=t.hp;recv(t,20,'nonAtk');ok('非アタック性ダメージは減らない',t.hp==h-20);const g=t.hp;t.bl=5;recv(t,20);ok('障壁で減ってからバリアで受ける(20→8→3)',t.hp==g-3&&t.bl==0,[g-t.hp]);t.bl=0;const k=t.hp;OPS.hit({c:{...mk('poke',0)},e:t},'敵',4);ok('多段は1ヒットごとに減る(3×4)',t.hp==k-12,k-t.hp)}
 t.act=t.acts[1];P.bl=0;{const h=P.hp;ok('予告も36',/ダメージ 36/.test(actTxt(t,t.act))&&eTotal()==36);await act('e');ok('堅持で受けるダメージは36',h-P.hp==36,h-P.hp)}
 ok('ターンが変わっても堅持のまま',t.md=='kenji'&&!/切り替え済み/.test(app()));await hitOn(p,'poke');ok('次のターンは切り替えられる → 制圧',t.md=='seiatsu'&&!/障壁12/.test(app()));
 go();t=by('turret');p=by('panel10');put('rain');G.en=6;await act('t',0,'u');ok('全体攻撃はパネルに当たらず、切り替わらない・「1体だけ」でダメージ2倍',t.md=='seiatsu'&&t.hp==500-24,[t.md,500-t.hp]);
 go();t=by('turret');p=by('panel10');{let n=0;for(let i=0;i<60;i++)TG({},'敵ランダム').forEach(e=>{if(e.gim)n++});ok('ランダム攻撃はパネルを狙わない',!n);nrHit(5);drain();ok('ナチュリファクトなど自動のダメージでは切り替わらない',t.md=='seiatsu'&&t.hp==495)}
 lvAdd(p,'down',3,3);addSt(p,'stun');gain(p,30);ok('パネルに状態異常・バリアは付かない',!lvTxts(p).length&&!Object.keys(p.st).length&&!p.bl,p.st);recv(p,99999);ok('パネルは倒れない',!p.dead);G.q=[];
 t.act=t.acts[2];ok('妨害の予告',actTxt(t,t.act)=='妨害 フィールド1段目のカード全てに反動20を付与',actTxt(t,t.act));await act('e');{const r1=Z.lane.map(L=>L[0]),up=Z.lane.flatMap(L=>L.slice(1));ok('妨害: 次のターンの1段目5枚だけに反動20',r1.every(c=>c.en.includes('recoil20'))&&!up.some(c=>c.en.includes('recoil20')),[r1.map(c=>c.en),up.length]);
  const c=put('poke',1);c.en.push('recoil20');const h=P.hp;P.bl=5;G.en=6;PRE=t;await act('t',1,'u');ok('使うと20ダメージ(バリアで防げる)・使ったら外れる',h-P.hp==15&&!c.en.includes('recoil20'),h-P.hp)}
 {go();t=by('turret');t.act=t.acts[2];const r1=()=>Z.lane.map(L=>L[0]),rc=c=>c.en.filter(k=>/^recoil/.test(k)).join();setMode(t,'kenji');ok('堅持: 妨害の予告は反動8',/反動8を付与/.test(actTxt(t,t.act)),actTxt(t,t.act));await act('e');ok('堅持: 1段目5枚に反動8だけ',r1().every(c=>rc(c)=='recoil8'),r1().map(rc));render();ok('カード面と説明に反動8',/反動8/.test(clF(r1()[0]))&&/8ダメージ/.test(cdHtml(r1()[0],true))&&!/20ダメージを受ける/.test(cdHtml(r1()[0],true)));
  setMode(t,'seiatsu');ok('付いたあとにモードを変えても8のまま',rc(r1()[0])=='recoil8');{const c=put('poke',2);c.en.push('recoil8');const h=P.hp;P.bl=5;G.en=6;PRE=t;await act('t',2,'u');ok('使うと8ダメージ(バリアで防げる)・使ったら外れる',h-P.hp==3&&!rc(c),h-P.hp)}
  OPS.recoil({e:t},20,'全','1段目');ok('重ねても大きい方だけ(8→20)',r1().every(c=>rc(c)=='recoil20'),r1().map(rc));setMode(t,'kenji');OPS.recoil({e:t},20,'全','1段目');ok('20のカードに8は付かない',r1().every(c=>rc(c)=='recoil20'));go();t=by('turret');lvAdd(t,'down',3,3);ok('砲塔に弱化が付くと反動も同じ割合で下がる',rcAmt(t,20)==rd(20*(1-LVT.down[3])),rcAmt(t,20))}
 {const seen={};go();t=by('turret');for(let i=0;i<30;i++){roll();const k=t.acts.indexOf(t.act);seen[k]=(seen[k]||0)+1}ok('3つの行動が袋どおり均等',[0,1,2].every(k=>Math.abs(seen[k]-10)<=1),seen)}
 go();t=by('turret');t.hp=10;await hitOn(t,'poke');ok('砲塔を倒せば勝利(パネルが残っていても)',G.over=='勝利!',G.over);
 {expStart();CRS.ex.t='b';fight(['houto']);ok('スカウトは砲塔だけ',scCand().map(c=>c.id).join()=='turret');recv(by('turret'),9999);await act('z');render();ok('遠征でも勝利・画面に undefined なし',G.over=='勝利!'&&!/undefined|NaN/.test(app()),G.over);ok('図鑑の倒した数は砲塔だけ',DEX.enemy.turret.n.kill>=1&&!(DEX.enemy.panel10.n.kill));ok('図鑑の文',/モード/.test(dexEnemyRow('turret',1))&&/ギミック/.test(dexEnemyRow('panel10',1))&&!/undefined/.test(dexEnemyRow('turret',1)+dexEnemyRow('panel10',1)))}
 {ENEMY.zzB={n:'テストボス',hp:100,atk:100,def:100,pt:V(1),md0:'a',modes:{a:{n:'第1',txt:''},b:{n:'第2',txt:'',atk:50,acts:[{n:'大技',pw:200,ops:HIT}],on:[['lv','up',1,3,'敵'],['wall',4,2]]},c:{n:'第3',txt:'',def:100}},mdTr:[{when:'hp',at:50,to:'b'},{when:'turn',at:3,to:'c'}],acts:[{n:'小技',pw:100,ops:HIT}]};FIGHT.zzB={n:'t',es:['zzB']};home();init('zzB');const b=G.es[0];
  recv(b,49);drain();ok('ボス用: HP51%ではそのまま',b.md=='a');recv(b,1);drain();ok('ボス用: HP50%で形態変化(行動・攻撃力・入った時の効果が変わる)',b.md=='b'&&b.act.n=='大技'&&lvTop(b,'up')==1&&eatk(b,b.act)>=30&&wallOf(b)==4,[b.md,b.act.n,wallOf(b)]);P.hp=maxHp();await act('e');ok('ターン数のある障壁は1減る',walls(b)[0].t==1);P.hp=maxHp();await act('e');ok('切れる・ターン3で次の形態',wallOf(b)==0&&b.md=='c',[wallOf(b),b.md]);b.hp=30;recv(b,1);drain();ok('HPの形態変化は1回だけ',b.md=='c');delete ENEMY.zzB;delete FIGHT.zzB}
 return out}],
['まとめて調整(12-23)',async()=>{const out=[];const ok=(n,c,x)=>out.push((c?'OK  ':'NG  ')+n+(x!==undefined&&!c?' → '+JSON.stringify(x):''));
 FX.speed=Object.keys(FX.sc).find(k=>!FX.sc[k])||FX.speed;const app=()=>document.getElementById('app').innerHTML.replace(/<wbr>/g,''),act=async(t,i,m)=>{A(t,i,m);for(let k=0;k<200&&busy;k++)await new Promise(r=>setTimeout(r,1))},$=i=>document.getElementById(i);
 const put=(id,j=0)=>{const c=mk(id,0),o=Z.lane[j][0];if(o)move(o,'disc');move(c,'lane',j);const L=Z.lane[j];L.unshift(L.splice(L.indexOf(c),1)[0]);return c},drain=()=>{while(G.q.length){const d=G.q.shift();OPS[d[0]]({},...d.slice(1))}};
 ok('マップの表記: 四兄弟はまとめる・ほかは今までどおり',esTxt(FSET.ferea.es)=='フェレア四兄弟'&&esTxt(['twin','twin'])=='鏡写しの双子×2'&&esTxt(['B','buta','buta'])=='ケチャラガー、ブタルカン×2',esTxt(FSET.ferea.es));
 {expStart();const e=CRS.ex;let n=e.M.flat().find(x=>x.t=='sw');n.es=[...FSET.ferea.es];const f=e.M.findIndex(r=>r.includes(n)),q=spotInfo(e,f,e.M[f].indexOf(n));ok('スポット名は中ボス・層ボス',q.name=='中ボススポット'&&q.lines.join()=='敵: フェレア四兄弟'&&SPT.boss.n=='層ボススポット',q);mapUI();const tx=app().replace(/<[^>]*>/g,'');ok('画面に「強敵」が残っていない',!/強敵/.test(tx+NR.map(r=>r.d).join()+JSON.stringify([UTX,EVT,CTX]))&&/層ボス/.test(tx))}
 home();init('houto');{const p=G.es[0],t=G.es[1];ok('パネル: 全体攻撃無効と書いてある',/全体攻撃を受けない/.test(app()));OPS.hit({c:mk('rain',0)},'敵全体');drain();ok('全体攻撃では切り替わらない',t.md=='seiatsu'&&t.hp<500);OPS.hit({c:mk('poke',0),e:p},'敵');drain();ok('単体攻撃では切り替わる',t.md=='kenji');put('rain');ok('通り雨の表記: 砲塔戦は敵1体扱いで24',/24ダメージ/.test(clF(Z.lane[0][0]))&&/適用中/.test(clF(Z.lane[0][0])),clF(Z.lane[0][0]))}
 home();init('chain');{const c=put('rain');ok('通り雨の表記: 2体なら12',/12ダメージ/.test(clF(c))&&!/適用中/.test(clF(c)),clF(c));recv(G.es[0],9999);ok('1体になると24(面・詳細)',/24ダメージ/.test(clF(c))&&/24ダメージ/.test(cdHtml(c,true)),clF(c));ok('ホームのカード面は12のまま',/12ダメージ/.test(cl(c)));const e=G.es[1],h=e.hp;G.en=6;await act('t',0,'u');ok('表記どおり24ダメージ(二重にかからない)',h-e.hp==24,h-e.hp);const b=mk('beam',0),a1=clF(b);G.turn=20;ok('万事解決ビームも、20ターン目から表記が変わる',a1!=clF(b)&&/適用中/.test(clF(b)))}
 ok('身構え60',T.brace.pw[0]==60||val(T.brace.pw[0])==60);{const c=mk('eruption',0);ok('イラプション310・310・Lv1バリア強化3T',val(c.pw[0])==310&&c.ops.map(q=>q[0]).join()=='hit,block,lv'&&c.ops[2].join()=='lv,bup,1,3')}
 home();init('B');{const c=put('inspire');ok('ひらめきは使い捨て',/使い捨て/.test(clF(c))&&!/消滅/.test(clF(c)));toDisc(c);ok('捨てられたら捨て札に行く',c.z=='disc');const d=put('inspire');await act('t',0,'u');ok('使うとなくなる',d.z=='gone',d.z)}
 {const c=put('dfS');c.en.push('recoil10');P.bl=0;G.en=6;const h=P.hp;await act('t',0,'u');ok('反動つきの防御: 得たバリア15で反動10を防ぐ',P.hp==h&&P.bl==5,[h-P.hp,P.bl]);ok('反動の説明',['反動10','反動20'].every(k=>/バリアで防げる/.test(CTX.KW[k])&&!/無視/.test(CTX.KW[k])))}
 home();init('B');{G.en=3;Z.lane.forEach((L,j)=>{while(L.length>1)move(L[1],'disc')});render();const b=()=>document.querySelector('.ends').children;ok('左がシャッフル・右がターン終了',/全シャッフル/.test(b()[0].textContent)&&/ターン終了/.test(b()[1].textContent));ok('できる時は光る',b()[0].classList.contains('glow')&&!b()[0].disabled);
  b()[0].click();await new Promise(r=>setTimeout(r,30));ok('シャッフルは、スタミナが残っていても確認なしで実行',!document.querySelector('[id^=ov]')&&fldN()==15);ok('できない時は暗い',b()[0].classList.contains('off')&&b()[0].disabled&&(T.obsid||/使用済み/.test(b()[0].textContent)));
  if(T.obsid){const T0=G.turn;for(let k=0;k<3;k++){Z.lane.forEach(L=>{while(L.length>1)move(L[1],'disc')});render();b()[0].click();await new Promise(r=>setTimeout(r,30))}ok('シャッフルは同じターンに何回でもできる',G.turn==T0&&fldN()==15,fldN())}
  await act('e');G.en=0;Z.lane.forEach(L=>{while(L.length>1)move(L[1],'disc')});render();b()[0].click();await new Promise(r=>setTimeout(r,30));ok('スタミナ0なら確認なしで実行',!$('ovShuf')&&fldN()==15)}
 {expStart();exEnter(0);CRS.ex.t='ev';CRS.ev={id:'depot'};evUI();evGo(1);const id=CRS.nr[CRS.nr.length-1],r=nrRow(id);ok('集積所: 何をもらったか、大きな窓で出る',!!$('ovGot')&&$('ovGot').textContent.includes(r.n),r.n);$('ovGot').querySelector('button').click();ok('閉じても結果に残る',!$('ovGot')&&app().includes(r.n))}
 home();init('boss');ok('ノースリーバー: 96ダメージ',eatk(G.es[0],G.es[0].acts[0])==96);
 home();init('QS');{const e=G.es[0];ok('イルニュール: 名前・行動4つ',e.n=='イルニュール'&&e.acts.length==4&&e.acts.some(a=>a.n=='何もしない')&&e.acts.some(a=>val(a.pw||0)==40));const idle={n:'x',ops:[]};e.act=e.acts[0];render();ok('予告に2ターン',/2ターン残るバリアを張る \\+53/.test(app())||/2ターン残るバリア/.test(app()),actTxt(e,e.act));await act('e');const v=e.pb[0].n;ok('バリアを得る',v>0&&/持続バリア/.test(app()),v);e.act=idle;await act('e');ok('次の自分のターンにも残る',e.pb.length==1&&e.pb[0].n==v);const h=e.hp;recv(e,10);ok('ダメージを受け止める',e.hp==h&&e.pb[0].n==v-10);e.act=idle;await act('e');ok('2ターンで消える',!e.pb.length);const c={};for(let i=0;i<40;i++){roll();c[e.act.n]=(c[e.act.n]||0)+1}ok('4つが均等',Object.keys(c).length==4&&Object.values(c).every(v=>Math.abs(v-10)<=1),c)}
 {const lose=(x)=>{};expStart();CRS.ex.t='b';fight(['B','B']);G.es.forEach(e=>e.dead=1);G.over='勝利!';courseEnd();ok('XP: ケチャラガー2体(強さ点8×倍率)',G.xg==(T.obsid?992:888),G.xg);CRS.ex.t='boss';fight(['boss']);G.es.forEach(e=>e.dead=1);G.over='勝利!';courseEnd();ok('XP: 1層の層ボスは2300',G.xg==2300,G.xg);G=null}
 {const r=()=>'B',R={};for(const L of [1,2,3]){let s=0;const n=700;for(let k=0;k<n;k++){const M=genMapEs(L);CRS={ex:{L}};let i=rand()*M[0].length|0;const u={};for(let f=0;f<M.length;f++){const q=M[f][i],es=q.t=='b'?exEnc(r,L,exHalf(f),id=>u[id]||0,f):q.t=='sw'?q.es:[];[...new Set(es)].forEach(x=>u[x]=(u[x]||0)+1);es.forEach(x=>s+=x=='party'?18.6:val(ENEMY[x].pt));if(q.nx.length)i=q.nx[rand()*q.nx.length|0]}}R[L]=Math.round(s/n*val(FR.coef[L])/val(FR.boss[L])*100)/100}CRS=null;ok('XP: どの層も、ボス以外の合計が層ボスの2倍ちょい',Object.values(R).every(v=>v>2&&v<2.6),R);out.push('OK  (参考)倍率 '+JSON.stringify(R))}
 {expStart();CRS.xp=1234;const o=saveAll();o.grXp=12;o.crs.xp=9;delete o.xu;ok('古いセーブのXPは100倍で読む',loadText(JSON.stringify(o))&&GR.xp==1200&&CRS.xp==900,[GR.xp,CRS.xp]);const t=saveText();loadText(t);ok('新しいセーブは2重に増えない',GR.xp==1200&&CRS.xp==900)}
 return out}],
['キドシアとエルドラドーク',async()=>{const out=[];const ok=(n,c,x)=>out.push((c?'OK  ':'NG  ')+n+(x!==undefined&&!c?' → '+JSON.stringify(x):''));
 FX.speed=Object.keys(FX.sc).find(k=>!FX.sc[k])||FX.speed;const app=()=>document.getElementById('app').innerHTML.replace(/<wbr>/g,''),act=async(t,i,m)=>{A(t,i,m);for(let k=0;k<200&&busy;k++)await new Promise(r=>setTimeout(r,1))},idle=()=>({n:'x',ops:[]}),go=id=>{home();init(id);P.bl=0;return G.es[0]};
 const put=(id,j=0,r=0)=>{const c=mk(id,0),o=Z.lane[j][r];if(o)move(o,'disc');move(c,'lane',j);const L=Z.lane[j];L.splice(r,0,L.splice(L.indexOf(c),1)[0]);return c};
 let e=go('ZP');ok('キドシア: 40・24・96',e.n=='キドシア多足トンボ'&&e.acts.map(a=>eatk(e,a)).join()=='40,24,96',e.acts.map(a=>eatk(e,a)));e.act=e.acts[1];{const h=P.hp;await act('e');ok('攻撃24のあとLv2増強',h-P.hp==24&&lvTop(e,'up')==2&&eatk(e,e.acts[2])==115,[h-P.hp,eatk(e,e.acts[2])])}
 e=go('ZP');e.hp=e.mhp=9999;e.act=e.acts[2];render();ok('「あと4回」と出る',/あと4回攻撃/.test(app()));for(let i=0;i<3;i++){put('poke');G.en=6;await act('t',0,'u')}ok('3回では止まらない(あと1回)',!e.sk&&/あと1回/.test(app()));put('poke');G.en=6;await act('t',0,'u');ok('4回で行動不能・表示も変わる',e.sk==1&&/行動不能/.test(app())&&!/あと/.test(eNext(e))&&/止めた/.test(G.msg));{const h=P.hp;P.bl=0;await act('e');ok('集中攻撃を受けない',P.hp==h&&!e.sk,h-P.hp)}
 e.act=e.acts[2];ok('次に来た時は、また4回から',brkLeft(e)==4);OPS.hit({c:mk('poke',0),e},'敵',2);ok('多段は1ヒットずつ',brkLeft(e)==2);recv(e,5,'nonAtk');nrHit(5);ok('アタック以外は数えない',brkLeft(e)==2);{const h=P.hp;P.bl=0;await act('e');ok('止められないと96',h-P.hp==96,h-P.hp)}e.act=e.acts[0];OPS.hit({c:mk('poke',0),e},'敵',5);ok('ほかの行動は止まらない',!e.sk);
 e=go('EV');const mix=e.acts.find(a=>a.n=='混入'),n0=Z.deck.length;e.act=mix;ok('混入の予告',actTxt(e,mix)=='混入 山札の1番奥に明滅10枚を加える(各レーンに2枚)',actTxt(e,mix));await act('e');const b=()=>Z.deck.filter(c=>c.btm).length;ok('奥に10枚・普通の山札より後',b()==10&&Z.deck.slice(0,10).every(c=>c.id=='meimetsu'));ok('枚数の表示',/\\(奥10\\)/.test(app())||app().includes('(奥10)'));ok('混入は1回だけ',!e.acts.includes(mix)&&e.acts.length==3);{let r=0;for(let i=0;i<30;i++){roll();if(e.act.n=='混入')r++}ok('そのあとは出ない',!r)}
 const per=()=>Z.lane.map((_,j)=>Z.deck.filter(c=>c.btm&&c.bl==j).length).join();ok('各レーンに2枚ずつ',per()=='2,2,2,2,2',per());
 doShuffle();ok('シャッフルしても奥に残る',b()==10&&Z.deck.slice(0,10).every(c=>c.btm)&&!Z.lane.flat().some(c=>c.btm));OPS.addDeck({},'junk',5);ok('途中に加えたカードは奥に入らない',Z.deck.slice(0,10).every(c=>c.btm));
 {const sv=snap();while(Z.deck.some(c=>!c.btm))move(Z.deck[Z.deck.length-1],'disc');Z.lane[0].slice().forEach(c=>move(c,'disc'));for(let i=0;i<20;i++){fillLane(0);refill(0);fillVac();Z.lane[0].slice().forEach(c=>move(c,'gone'))}ok('1レーンだけ空けても、そのレーンの2枚しか出ない',per()=='0,2,2,2,2',per());restore(sv)}
 e.act=idle();{while(Z.deck.some(c=>!c.btm))move(Z.deck[Z.deck.length-1],'disc');Z.lane.forEach(L=>{while(L.length)move(L[0],'disc')});['poke','poke','poke','poke','poke'].forEach((k,j)=>{const c=mk(k,0);move(c,'lane',j)});Z.lane.forEach((L,j)=>fillLane(j));ok('普通の山札がなくなると出てくる',Z.lane.flat().filter(c=>c.btm).length==10&&b()==0);e.act=idle();const h=P.hp;P.bl=20;await act('e');ok('10枚×15=150をバリア20で防いで130・全部消滅',h-P.hp==130&&Z.gone.filter(c=>c.btm).length==10,[h-P.hp,Z.gone.length])}
 e=go('EV');e.act=idle();{const c=put('meimetsu',0,0),n1=Z.lane[0][1],c2=put('meimetsu',1,2),h=P.hp;ok('カードの文',/15ダメージ/.test(clF(c))&&/消滅/.test(clF(c))&&/ 0E/.test(clF(c))&&/山札の1番奥/.test(cdHtml(c,true)),clF(c));await act('e');ok('3段目でも受ける(2枚で30)',h-P.hp==30,h-P.hp);ok('1段目が明滅だった列は、次のカードが捨てられない',Z.lane[0][0]===n1)}
 {const c=put('meimetsu',2,0),en=G.en,h=P.hp;await act('t',2,'u');ok('0コストで使うと消えるだけ',c.z=='gone'&&G.en==en&&P.hp==h,[c.z,G.en])}{const c=put('meimetsu',0,0),h1=P.hp;P.bl=0;G.sh=0;doShuffle();ok('全シャッフルでも発動して消える',c.z=='gone'&&!Z.lane.flat().includes(c)&&h1-P.hp==15,[c.z,h1-P.hp]);G.sh=0;put('meimetsu',1,1);const h2=P.hp;CFG.shufN.m=[99];await act('x');CFG.shufN.m=[];ok('ボタンのシャッフルでも発動・結果が出る',h2-P.hp==15&&/明滅1枚/.test(G.msg),[h2-P.hp,G.msg])}
 {put('meimetsu',0,0);P.hp=10;P.bl=0;await act('e');ok('明滅で倒れると敗北',G.over=='敗北…',G.over)}
 {expStart();CRS.ex.t='b';fight(['KR','MN']);ok('ズシンガメ・ナマクラマキリ: HP・強さ点・スカウト',G.es.map(e=>e.n+e.hp).join()=='ズシンガメ225,ナマクラマキリ190'&&G.pts==15&&val(ENEMY.KR.pt)==(T.obsid?7:8)&&scCand().map(c=>c.id).join()=='KR,MN',G.pts);const u=mkSpecies({n:'x',src:'KR',cards:[],big:[],...SCSP.KR});ok('味方版の数値',val(u.hp)==130&&val(u.atk)==150&&val(u.def)==170);ok('1層に仮の名前が残っていない',![...EXP.enc[1].f,...EXP.enc[1].b,...EXP.elite[1].map(x=>setEs([x]))].flat().some(id=>/仮/.test(ENEMY[id].n)))}
 {expStart();CRS.ex.t='b';fight(['EV','ZP']);ok('スカウトは2体とも',scCand().map(c=>c.id).join()=='EV,ZP');ok('エルドラドーク2体の組はない',!EXP.enc[1].b.some(g=>g.filter(x=>x=='EV').length>1)&&EXP.enc[1].b.some(g=>g.join()=='EV'));render();ok('画面に undefined なし',!/undefined|NaN/.test(app()+dexCardRow('meimetsu',1)))}
 return out}],
['オオヨイヤミガエリ',async()=>{const out=[];const ok=(n,c,x)=>out.push((c?'OK  ':'NG  ')+n+(x!==undefined&&!c?' → '+JSON.stringify(x):''));
 FX.speed=Object.keys(FX.sc).find(k=>!FX.sc[k])||FX.speed;const app=()=>document.getElementById('app').innerHTML.replace(/<wbr>/g,''),act=async(t,i,m)=>{A(t,i,m);for(let k=0;k<300&&busy;k++)await new Promise(r=>setTimeout(r,1))},idle=()=>({n:'x',ops:[]});
 const put=(id,j=0)=>{const c=mk(id,0),o=Z.lane[j][0];if(o)move(o,'disc');move(c,'lane',j);const L=Z.lane[j];L.unshift(L.splice(L.indexOf(c),1)[0]);return c},go=()=>{home();init('TR');P.bl=0;return G.es[0]},safe=()=>{P.hp=maxHp();P.bl=0},an=(e,n)=>ENEMY.TR.acts.map((a,i)=>e.acts[i]).find(a=>a.n==n);
 ok('2層の層ボスだけ',T.houshi?[1,2,3].every(l=>EXP.boss[l].includes(spotEs('boss',l)[0])):spotEs('boss',1)[0]=='boss'&&spotEs('boss',2)[0]=='TR'&&spotEs('boss',3)[0]=='boss3');ok('2層の通常には出ない',!JSON.stringify(EXP.pick).includes('"TR"'));{expStart();const S=new Set();for(let i=0;i<200;i++)S.add(exEnc(()=>'B',2,'b',()=>0,7).sort().join());ok('2層後半は4枠から2枠(ケチャラガーは3体で1枠)',T.houshi?S.size==10:[...S].sort().join('/')=='B,B,B,BR/B,B,B,merry/B,B,B,rokuro/BR,merry/BR,rokuro/merry,rokuro',[...S])}
 let e=go();ok('ステータス・ボス戦・25点',[e.hp,val(e.atk),val(e.def)].join()==(T.houshi?'900,700,330':'1400,980,330')&&G.kind=='boss'&&G.pts==25);const h0=P.hp,a=[e.act.n];await act('e');a.push(e.act.n);await act('e');a.push(e.act.n);ok('最初の2ターンは何もしない・3ターン目から動く',a[0]=='何もしない'&&a[1]=='何もしない'&&a[2]!='何もしない'&&P.hp==h0,a);{const c={};for(let i=0;i<40;i++){roll();c[e.act.n]=(c[e.act.n]||0)+1}const k=T.houshi?4:5;ok('どの行動も均等',Object.keys(c).length==k&&Object.values(c).every(v=>Math.abs(v-40/k)<=1),c)}
 e=go();e.wait=0;safe();e.act=an(e,'攻撃');{const h=P.hp;await act('e');ok('攻撃70(本体は98)',h-P.hp==(T.houshi?70:98),h-P.hp)}e.act=an(e,'防御');render();ok('防御の予告',/壊れるまで残るバリアを張る \\+53/.test(app())||app().includes('壊れるまで残るバリアを張る +53'),actTxt(e,e.act));safe();await act('e');ok('永続バリア53・弱化Lv2',e.pb[0].n==53&&lvTop(P,'down')==2);e.act=idle();await act('e');e.act=idle();await act('e');ok('永続バリアは残り続ける・弱化は2ターン後も効く',e.pb[0].n==53&&/持続バリア 53\\(残X\\)/.test(stTxts(e,true).join())||e.pb[0].n==53&&stTxts(e,true).join().includes('残X')&&lvTop(P,'down')==2);e.act=an(e,'防御');await act('e');ok('重ねると106',e.pb.length==1&&e.pb[0].n==106,e.pb);{const h=e.hp;recv(e,120);ok('永続バリアが先に削れる',e.hp==h-14&&!e.pb.length)}
 e=go();e.wait=0;e.act=an(e,'妨害');await act('e');ok('脆化・被ダメージ増加 Lv3(どちらも1ターン)',lvTop(P,'bdown')==3&&lvTop(P,'ddown')==3&&P.st.lv.ddown[0].t==1&&P.st.lv.bdown[0].t==1);ok('自分のターンのバリアが30%減る',rd(15*.7)==amt(mk('dfS',0),true)||amt(mk('dfS',0),true)<15,amt(mk('dfS',0),true));safe();e.act=an(e,'攻撃');{const h=P.hp;await act('e');ok('次の攻撃は30%増し',h-P.hp==(T.houshi?91:127),h-P.hp);safe();e.act=an(e,'攻撃');const g=P.hp;await act('e');ok('その次は元に戻る',g-P.hp==(T.houshi?70:98),g-P.hp)}
 e=go();e.wait=0;e.act=an(e,'攻撃');e.hp=1;safe();{const T0=G.turn,h=P.hp;put('poke');G.en=6;await act('t',0,'u');const m=G.es.filter(x=>x.id=='mui');ok('倒しても戦闘は続き、自動でターンが終わる',!G.over&&G.turn==T0+1,[G.over,G.turn-T0]);ok('ムイ3体が出現・出たターンは無行動',m.length==3&&P.hp==h&&m.every(x=>!x.st.idle&&x.act&&x.hp==200),[m.length,h-P.hp]);ok('次の自分のターンはスタミナ6・残り6ターンの表示',G.en==6&&/あと6ターンで倒れる/.test(app())&&!/undefined|NaN/.test(app()),G.en);ok('ムイの行動 35・18×2・バリア20',m[0].acts.slice(0,2).map(q=>eatk(m[0],q)).join()=='35,18'&&actTxt(m[0],m[0].acts[2]).includes('+20'));
  for(let i=0;i<5;i++){safe();await act('e')}ok('5ターンたっても残っている',foes().length==3&&!G.over&&/あと1ターン/.test(app()),foes().length);safe();await act('e');ok('6ターンで倒れて勝利',!foes().length&&G.over=='勝利!',G.over)}
 {expStart();CRS.ex.L=2;CRS.ex.t='boss';fight(['TR']);const b=G.es[0];recv(b,99999);await act('z');ok('遠征でも、転換の間は報酬に進まない',!G.over&&foes().length==3);G.es.forEach(x=>{if(!x.dead)recv(x,9999)});await act('z');render();ok('ムイを全員倒すと勝利・スカウトはボスだけ・XP2300',G.over=='勝利!'&&G.sct.map(c=>c.id).join()=='TR'&&G.xg==2300,[G.over,G.xg])}
 e=go();e.wait=0;e.act=idle();e.hp=5;(G.dots=G.dots||[]).push({e,n:2,v:10});await act('e');ok('敵ターンの継続ダメージで倒しても出現する',!G.over&&foes().length==3&&foes().every(x=>x.life==6),G.over);
 e=go();e.hp=1;P.hp=5;P.bl=0;{const c=put('poke');c.en.push('recoil20');G.en=6;await act('t',0,'u');ok('相打ちなら敗北',G.over=='敗北…',G.over)}
 return out}],
['2層の通常4種と破棄の予告',async()=>{const out=[];const ok=(n,c,x)=>out.push((c?'OK  ':'NG  ')+n+(x!==undefined&&!c?' → '+JSON.stringify(x):''));
 FX.speed=Object.keys(FX.sc).find(k=>!FX.sc[k])||FX.speed;const app=()=>document.getElementById('app').innerHTML.replace(/<wbr>/g,''),act=async(t,i,m)=>{A(t,i,m);for(let k=0;k<300&&busy;k++)await new Promise(r=>setTimeout(r,1))},idle=()=>({n:'x',ops:[]}),safe=()=>{P.hp=maxHp();P.bl=0};
 const put=(id,j=0,r=0)=>{const c=mk(id,0),L=Z.lane[j],o=L[r];if(o)move(o,'disc');move(c,'lane',j);L.splice(r,0,L.splice(L.indexOf(c),1)[0]);return c},go=(...es)=>{expStart();CRS.ex.L=2;CRS.ex.t='b';fight(es);safe();return G.es[0]},an=(e,n)=>e.acts.find(a=>a.n==n),reds=()=>[...document.querySelectorAll('.c.aim')].map(b=>b.dataset.uid);
 let e=go('BR','merry');ok('4種の数値',['BR','rokuro','neko','blinker'].map(k=>[ENEMY[k].n,ENEMY[k].hp,ENEMY[k].atk,ENEMY[k].def]).join('/')=='ジャックメイト,255,700,260/ロクロリア,230,350,200/踊り子ネコ,150,300,270/ヘヴィ・ブリンカー,220,550,220');ok('ジャックメイト 70・42×2',e.acts.slice(1).map(a=>eatk(e,a)).join()=='70,42',e.acts.map(a=>a.pw&&eatk(e,a)));G.es[1].act=idle();
 const solo=(j,r)=>{Z.lane.forEach((L,a)=>L.forEach((c,b)=>{put('dfS',a,b)}));return put('poke',j,r)};
 {const c=solo(2,2);put('poke',0,0);e.act=an(e,'引き裂き');aimSet();render();ok('予告は2・3段目のオフェンス。赤枠はそのカードだけ',e.aim.length==1&&e.aim[0]===c&&reds().join()==''+c.uid,reds());ok('予告の文',eNext(e)=='引き裂き 赤枠のカード1枚'+(T.houshi?'':'と、このターンに最初に出てくるオフェンスカード1枚')+'を捨てさせる',eNext(e));await act('e');ok('予告どおり捨てられる',c.z=='disc')}
 {const c=solo(1,1);G.es[1].act=idle();e.act=an(e,'引き裂き');aimSet();e.aimN=0;put('poke',3,2);move(c,'gone');render();ok('先に使えば赤枠は消える',!reds().length);const o=Z.lane[3][2];await act('e');ok('先に使えば不発(ほかのカードは無事)',o.z=='lane',o.z)}
 {for(let i=0;i<4;i++)solo(0,0);Z.lane[0][0]&&put('dfS',0,0);e.act=an(e,'引き裂き');aimSet();render();ok('対象がない時',(T.houshi?/捨てさせるカードなし/:/引き裂き このターンに最初に出てくるオフェンスカード1枚を捨てさせる/).test(app())&&!reds().length)}
 {const c=solo(2,2);e.act=an(e,'引き裂き');aimSet();e.sk=1;render();ok('行動不能なら赤枠なし',!reds().length);e.sk=0;for(let i=0;i<40;i++){roll();aimSet();render();if((e.act.n=='引き裂き')!=(reds().length>0)&&LVL().some(L=>L.slice(1).some(c=>fOK(c,'オフェンス')))){ok('予告と赤枠が一致',false,e.act.n);break}}}
 e=go('DS');e.act=an(e,'大破壊');aimSet();render();ok('ほかの破棄の敵も2枚予告',reds().length==2,reds().length);{const a=[...e.aim];await act('e');ok('2枚とも予告どおり',a.every(c=>c.z!='lane'),a.map(c=>c.z))}
 e=go('rokuro');const boom=[];ok('最初は あと3ターン',/あと3ターンで大爆発/.test(app())&&e.act.n=='攻撃');for(let i=0;i<3;i++){safe();const h=P.hp;await act('e');boom.push(h-P.hp)}ok('3回攻撃35',boom.join()=='35,35,35',boom);ok('4ターン目は大爆発175の予告',/大爆発 ダメージ 175・自分も倒れる/.test(app())&&!/ターンで大爆発/.test(app()),actTxt(e,e.act));{safe();const h=P.hp,T0=G.turn;await act('e');ok('175を受けて、敵が倒れて勝利',h-P.hp==175&&e.dead&&G.over=='勝利!'&&G.turn==T0,[h-P.hp,G.over])}
 e=go('rokuro');for(let i=0;i<3;i++){safe();await act('e')}P.hp=100;P.bl=0;await act('e');ok('爆発で倒されたら敗北',G.over.startsWith('敗北'),G.over);
 e=go('rokuro','merry');for(let i=0;i<4;i++){safe();G.es[1].act=idle();await act('e')}ok('相方が残れば続く',!G.over&&e.dead&&foes().length==1,G.over);
 e=go('neko','spider');{const m=G.es[1];m.act=idle();e.act=an(e,'応援の舞');await act('e');ok('全員にLv2増強',lvTop(e,'up')==2&&lvTop(m,'up')==2);m.act=idle();e.act=an(e,'守りの舞');await act('e');ok('全員にバリア41',m.bl==e.bl&&e.bl==pow(V(270),V(150))&&e.bl>=40,[e.bl,m.bl]);ok('特性が出る',/自分以外の敵が全員倒れると、倒れる/.test(app()));recv(m,99999);await act('z');ok('相方が倒れるとネコも倒れて勝利',e.dead&&G.over=='勝利!',G.over)}
 e=go('neko','spider','merry');recv(G.es[1],99999);ok('2体目が残っていれば倒れない',!e.dead);recv(e,99999);ok('ネコを先に倒しても相方は残る',foes().length==1);
 e=go('blinker');ok('ヘヴィ 55・31×2',e.acts.slice(0,2).map(a=>eatk(e,a)).join()=='55,31',e.acts.slice(0,2).map(a=>eatk(e,a)));e.act=an(e,'幻惑');{const all=()=>Z.deck.length+Z.disc.length+Z.gone.length+Z.hand.length+Z.lane.flat().length,n=all();render();ok('幻惑の予告',/フィールド1段目に幻惑2枚を加える/.test(app()));await act('e');ok('1段目に2枚・3段のまま・カードは減らない',Z.lane.filter(L=>L[0].id=='genwaku').length==2&&Z.lane.every(L=>L.length==3)&&all()==n+2,Z.lane.map(L=>L.length))}
 {const a=mk('poke',0);move(a,'hand');e.act=an(e,'目くらまし');aimSet();render();ok('ストックにも赤枠',reds().join()==''+a.uid&&/ストックを幻惑で埋める/.test(app()),reds());await act('e');ok('ストックが幻惑で埋まり、元は捨て札',Z.hand.length==val(CFG.hand)&&Z.hand.every(c=>c.id=='genwaku')&&a.z=='disc');e.act=an(e,'目くらまし');const u=Z.hand.map(c=>c.uid).join();render();ok('幻惑には赤枠なし',!reds().length);await act('e');ok('もう幻惑なら増えない',Z.hand.map(c=>c.uid).join()==u);safe();e.act=idle();G.en=6;const h=P.hp;await act('h',0);ok('ストックの幻惑を使うと反動20で消える',h-P.hp==20&&Z.hand.length==1,[h-P.hp,Z.hand.length])}
 {const S=new Set();for(let i=0;i<400;i++)exEnc(()=>'B',2,'f',()=>0,1).forEach(x=>S.add(x));ok('2層前半の種類',[...S].sort().join()==(T.houshi?'QS,blinker,metro,neko,spider,volta':'EV,QS,blinker,neko,rokuro,spider,volta'),[...S])}
 go('BR','rokuro');ok('スカウトできる',scCand().map(c=>c.id).join()=='BR,rokuro');render();ok('undefined なし',!/undefined|NaN/.test(app()));
 return out}],
['処理の順番とターン終了の確認',async()=>{const out=[];const ok=(n,c,x)=>out.push((c?'OK  ':'NG  ')+n+(x!==undefined&&!c?' → '+JSON.stringify(x):''));
 FX.speed=Object.keys(FX.sc).find(k=>!FX.sc[k])||FX.speed;const act=async(t,i,m)=>{A(t,i,m);for(let k=0;k<300&&busy;k++)await new Promise(r=>setTimeout(r,1))},idle=()=>({n:'x',ops:[]}),hitA=()=>({n:'攻撃',pw:V(100),ops:[['hit','パーティ']]});
 const go=(es,nr=[])=>{expStart();nr.forEach(id=>nrGet(id,'t'));CRS.ex.t='b';fight(es);return G.es[0]};const dmgNr=NR.find(r=>(r.on||[]).some(o=>o.tr=='battleStart'&&o.fx.some(f=>f[0]=='dmg'))),barNr=NR.find(r=>(r.on||[]).some(o=>o.tr=='battleStart'&&o.fx.some(f=>f[0]=='bar'))),D=val(dmgNr.v),B=val(barNr.v);
 let e=go(['LJ'],[dmgNr.id]);ok('開始時の攻撃は、敵の開始時バリアに当たる',e.hp==100-Math.max(0,D-(T.obsid?38:75))&&e.bl==Math.max(0,(T.obsid?38:75)-D),[e.hp,e.bl]);e=go(['boss'],[dmgNr.id]);ok('毎ターンのバリアにも当たる',e.bl==Math.max(0,22-D)&&e.hp==400-Math.max(0,D-22),[e.hp,e.bl]);
 ENEMY.tmpS={n:'仮',hp:100,atk:100,def:100,pt:V(1),start:[['hit','パーティ',1,100],['block','自身',100]],acts:[{n:'x',ops:[]}]};
 {e=go(['tmpS'],[dmgNr.id,barNr.id]);ok('敵の開始時: バリアが先、攻撃は味方のバリアに当たる',P.hp==CRS.hp&&P.bl==B-10&&e.bl==Math.max(0,10-D)&&e.hp==100-Math.max(0,D-10),[P.hp,P.bl,e.bl,e.hp]);const b=P.bl;ok('開始時のバリアは1ターン目に残る',G.turn==1&&b>0);await act('e');ok('2ターン目には消える',P.bl==0&&G.turn==2,P.bl)}delete ENEMY.tmpS;
 e=go(['BR']);{const base=()=>eDmg(e,['hit','パーティ'],e.act);e.act=hitA();const b0=base();e.act={n:'x',ops:[['lv','ddown',3,1,'パーティ']]};await act('e');e.act=hitA();render();const f=base(),h=P.hp;P.bl=0;await act('e');ok('被ダメージ増加1ターン: 次の攻撃に効く・予告と同じ数字',f==rd(b0*1.3)&&h-P.hp==f,[b0,f,h-P.hp]);ok('そのあと切れる',!lvTop(P,'ddown'))}
 P.hp=maxHp();e.act=hitA();lvAdd(P,'dred',5,1);{const f=eDmg(e,['hit','パーティ'],e.act),h=P.hp;P.bl=0;await act('e');ok('自分に付けた被ダメージ減少1ターンも、次の攻撃に効く',h-P.hp==f&&f==35,[f,h-P.hp]);ok('切れる',!lvTop(P,'dred'))}
 {const L=T.pulp.ops.find(q=>q[0]=='lv');P.st={};OPS.lv({c:{}},...L.slice(1));const h=[];for(let i=0;i<3;i++){e.act=hitA();P.hp=maxHp();P.bl=0;await act('e');h.push(maxHp()-P.hp)}ok('パルプフォビアの被ダメージ増加2ターンは、攻撃2回分',h[0]==rd(70*1.2)&&h[1]==h[0]&&h[2]==70,h);P.hp=maxHp()}
 e.act={n:'x',ops:[['lv','up',2,1,'敵']]};await act('e');ok('敵の増強1ターンは、次の行動まで残る',lvTop(e,'up')==2);e.act=idle();await act('e');ok('次の行動のあとに切れる',!lvTop(e,'up'));
 lvAdd(e,'down',2,1);e.act=idle();await act('e');ok('自分が敵に付けた1ターンは、その敵ターンで切れる',!lvTop(e,'down'));lvAdd(P,'down',1,1);e.act={n:'x',ops:[['lv','down',3,1,'パーティ']]};await act('e');ok('弱い方は切れ、付いたばかりの強い方が残る',lvTop(P,'down')==3&&P.st.lv.down.length==1,P.st.lv.down);
 {const log=[],o=NRFX.dmg,q=NRFX.bar;NRFX.dmg=(...a)=>{log.push('d');o(...a)};NRFX.bar=(...a)=>{log.push('b');q(...a)};go(['BR'],[dmgNr.id,barNr.id]);NRFX.dmg=o;NRFX.bar=q;ok('味方もバリアが先・ダメージがあと',log.join()=='b,d',log)}
 {const ops=new Set();Object.values(ENEMY).forEach(x=>(x.acts||[]).forEach(a=>(a.ops||[]).forEach(q=>ops.add(q[0]))));const no=[...ops].filter(k=>!EOT[k]);ok('敵の行動の部品は、全部に文がある',!no.length,no)}
 e=go(['BR']);e.act=idle();const btn=()=>[...document.querySelectorAll('button.end')].find(b=>/ターン終了/.test(b.textContent)),w=()=>new Promise(r=>setTimeout(r,40)),ov=()=>document.getElementById('ovEnd');render();{const T0=G.turn;btn().click();ok('スタミナが残っていると、ターン終了の確認',!!ov()&&/スタミナが6残って/.test(ov().textContent)&&G.turn==T0,ov()&&ov().textContent);ov().querySelectorAll('button')[0].click();await w();ok('やめると続けられる',!ov()&&G.turn==T0);btn().click();ov().querySelectorAll('button')[1].click();await w();ok('選ぶと終わる',G.turn==T0+1&&!ov());e.act=idle();G.en=0;render();btn().click();await w();ok('0なら確認なし',G.turn==T0+2&&!ov())}
 return out}],
['デッキ・報酬・強化・マップ',async()=>{const out=[];const ok=(n,c,x)=>out.push((c?'OK  ':'NG  ')+n+(x!==undefined&&!c?' → '+JSON.stringify(x):''));
 FX.speed=Object.keys(FX.sc).find(k=>!FX.sc[k])||FX.speed;const app=()=>document.getElementById('app').innerHTML.replace(/<wbr>/g,''),act=async(t,i,m)=>{A(t,i,m);for(let k=0;k<300&&busy;k++)await new Promise(r=>setTimeout(r,1))},btn=t=>[...document.querySelectorAll('#app button')].find(b=>b.textContent.includes(t)),num=(a,id)=>a.filter(c=>c.id==id).length;
 expStart();ok('最初のデッキ'+(NB?24:36)+'枚: 通常攻撃11・防御9・防御大3・タックルなし',CRS.deck.length==(NB?24:36)&&num(CRS.deck,'poke')==11&&num(CRS.deck,'dfS')==9&&num(CRS.deck,'dfL')==3&&!num(CRS.deck,'tackle'),CRS.deck.length);
 const win=async(L,t,es)=>{expStart();CRS.ex.L=L;CRS.ex.t=t;fight(es);G.es.forEach(e=>{e.hp=0;e.dead=1});await act('z');render()};
 await win(1,'b',['B']);ok('報酬は3枚セット(レアと決めたカードは表のとおり)',G.rew.length>1&&G.rew.every(r=>r.rare?r.n==RPOOL.find(q=>q.id==r.id).n.b:r.n==({...(T.hallo?Object.fromEntries(Object.entries(RSET).map(([k,v])=>[k,v.b])):{}),aqua:1,inspire:1,oneMag:1,raid:1,jab:2,antis:2,flip:2,escape:2,moon:2,flock:2,...(T.bite?{focus:2,roar:2,hunt:2,closeIn:2,stormWind:2}:{}),...(T.devil?{mashi:2,serifu:2,tama:2,yoi:2,yobi:1,yake:2}:{}),...(T.obsid?{antis:1,mashi:1,yoi:1,flameEdge:2,orb:2,obsid:2,hone:1}:{})}[r.id]||(T[r.id].pas?1:3))),G.rew.map(r=>r.id+r.n));{const n=CRS.deck.length,r=G.rew[0];pickRew(0);ok('選ぶとセットの枚数だけ増える',CRS.deck.length==n+r.n)}
 {expStart();const c={common:new Set(),uncommon:new Set(),rare:new Set()};for(let i=0;i<60;i++)mkShop().filter(x=>x.t=='card').forEach(x=>c[x.pl].add(x.n));ok('店: コモン3枚(パッシブなどは1〜2枚)・多めのセット5枚',[...c.common].every(n=>n<=3)&&c.common.has(3)&&[...c.uncommon].join()=='5',[[...c.common],[...c.uncommon],[...c.rare]])}
 {const ids=[...new Set(PARTY.flatMap(o=>Object.keys(T).filter(id=>appear(id,o))).concat(buildDeck().map(c=>c.id)))].filter(id=>!T[id].upOf);const no=ids.filter(id=>!T[id].up||!T[T[id].up]);ok('手に入るカードは全部強化できる',!no.length,no);const same=ids.filter(id=>{const a=T[id],b=T[a.up];return JSON.stringify([a.co,a.pw,a.blm,a.ops,a.en])==JSON.stringify([b.co,b.pw,b.blm,b.ops,b.en])||b.co<0||b.cat!=a.cat||b.up});ok('強化で必ず何かが良くなり、分類は同じ・二重に強化しない',!same.length,same);ok('強化版は報酬・店に出ない',!Object.keys(T).some(id=>T[id].upOf&&id!='pokeP'&&PARTY.some(o=>appear(id,o))));const bad=ids.filter(id=>{const h=withP(()=>fx(mk(T[id].up,0)));return /undefined|NaN/.test(h)});ok('ワン・マガジンの文が、店などでも「効果なし」にならない',!/効果なし/.test(cl(mk('oneMag',3)))&&/スタミナ/.test(cl(mk('oneMag',3))),cl(mk('oneMag',3)));ok('強化版の説明文',!bad.length,bad)}
 {expStart();CRS.ex.t='b';fight(['B']);const c=mk('inspireP',1),L=Z.lane[0];move(L[0],'disc');const i0=Z.disc.filter(q=>q.id=='inspire'&&q.o==1).length;move(c,'lane',0);L.unshift(L.pop());G.en=6;await act('t',0,'u');ok('ひらめき＋: 2下げて、捨て札にひらめき',P.st.disc==2&&Z.disc.filter(q=>q.id=='inspire'&&q.o==1).length==i0+1,P.st.disc);{const d=mk('inspire',1),M=Z.lane[1];move(d,'lane',1);M.unshift(M.pop());await act('t',1,'u');ok('ひらめき: 同じターンに何回でも使える・重ならない',d.z=='gone'&&P.st.disc==2,[d.z,P.st.disc])}const f=mk('flameEdgeP',0),g=mk('flameEdge',0);G.en=6;fx(f);fx(g);ok('炎の刃角＋は1.5倍',Math.abs(val(f.pw[0])/val(g.pw[0])-1.5)<.03,[val(f.pw[0]),val(g.pw[0])]);nrGet('condenser','t');ok('ナチュリファクトは強化版にも効く',mk('thunderUpP',1).ops.some(q=>q[0]=='hit'))}
 expStart();if(NB)CRS.deck.push(mk('flameEdge',0),mk('rain',2),mk('inspire',1),mk('bilaster',3));CRS.ex.t='rest';CRS.hp=100;restUI();ok('休憩所: 回復か強化',/最大HPの30%を回復\\(\\+120\\)/.test(app())||app().includes('最大HPの30%を回復(+120)'),app().slice(0,300));{const n=num(CRS.deck,'poke');btn('カードを強化する').click();const at=id=>upCards().findIndex(q=>q.c.id==id),up=()=>document.getElementById('ovUp'),peek=id=>{restPick(at(id));const h=up().innerHTML;up().querySelectorAll('button')[0].click();return h};ok('カードの一覧が並ぶ(3列・枚数つき)',document.querySelectorAll('.dg .c').length==upCards().length&&(!T.zoufuku||new Set(upCards().map(q=>q.c.id+q.c.o)).size==upCards().length&&upCards().filter(q=>q.c.id=='poke').length==4)&&/×(11|3)/.test(app())&&!/undefined|NaN/.test(app()));{const a=peek('poke'),b=peek('flameEdge'),c=peek('thunderUp');ok('強化の前後が並び、変わる所が緑',/通常攻撃を2枚強化/.test(a)&&/15ダメージ/.test(a)&&/good">20ダメージ/.test(a)&&/威力が50%上がる/.test(b)&&/good">0E/.test(c)&&!/undefined|NaN/.test(a+b+c),[a.slice(-900),b.slice(-300)])}btn('戻る').click();ok('戻れる',!!btn('休む'));btn('カードを強化する').click();restPick(at('poke'));up().querySelectorAll('button')[1].click();ok('2枚強化されてマップへ・HPはそのまま',num(CRS.deck,'pokeP')==2&&num(CRS.deck,'poke')==n-2&&CRS.hp==100,[num(CRS.deck,'pokeP'),CRS.hp])}
 await win(1,'boss',['boss']);ok('1層ボス: レアの3択',G.rew&&G.rew.length==3&&/層ボスの報酬/.test(app())&&G.rew.every(r=>RPOOL.some(q=>q.id==r.id)||T[r.id].upOf)&&!/undefined|NaN/.test(app()),G.rew&&G.rew.map(r=>r.id));{const n=CRS.deck.length,r=G.rew[0];pickRew(0);ok('次にナチュリファクトの3択',CRS.deck.length==n+r.n&&G.rew2.length==3&&G.rew2.every(x=>x.t=='nr'));const k=(CRS.nr||[]).length;pickRew2(0);ok('手に入り、スカウトへ進む',CRS.nr.length==k+1&&!!G.scv&&G.scv.t=='list',G.scv);scDone();ok('次の層へ',G.scv&&G.scv.t=='go',G.scv)}
 await win(2,'boss',['TR']);await act('z');ok('2層ボスは転換のあとに報酬',!G.rew||G.rew.length==3);await win(3,'boss',['boss3']);ok('最後の層は今まで通り',!G.rew);
 {const n=600,t={b:0,sw:0,shop:0,rest:0,ev:0,boss:0};let br=0,st=0;for(let k=0;k<n;k++){const M=genMap();const c=ty=>M.flat().filter(x=>x.t==ty).length;if(c('sw')!=3||c('shop')!=(T.obsid?4:3)||c('rest')!=(T.obsid?3:2))t.bad=1;let i=rand()*M[0].length|0;for(let f=0;f<M.length;f++){const q=M[f][i];t[q.t]++;if(f<EXP.floors-2){st++;if(q.nx.length>1)br++}if(q.nx.length)i=q.nx[rand()*q.nx.length|0]}}ok('マップ: 中ボス・店・休憩の数、分岐4割以上',!t.bad&&br/st>.38,[t,br/st])}
 {const a=Object.keys(ENEMY).filter(id=>ENEMY[id].pty);ok('敵パーティの強さは変わらない',a.length==(T.houshi?7:6)&&a.slice(0,6).map(id=>ENEMY[id].pty.hp+'/'+ENEMY[id].pty.atk).join()=='120/300,340/160,70/270,220/350,75/100,80/245',a.map(id=>ENEMY[id].pty))}
 return out}],
['個体値・強化版・固定表示',async()=>{const out=[];const ok=(n,c,x)=>out.push((c?'OK  ':'NG  ')+n+(x!==undefined&&!c?' → '+JSON.stringify(x):''));
 FX.speed=Object.keys(FX.sc).find(k=>!FX.sc[k])||FX.speed;const app=()=>document.getElementById('app').innerHTML.replace(/<wbr>/g,''),W=()=>new Promise(r=>setTimeout(r,5)),wait=async()=>{for(let k=0;k<300&&busy;k++)await W()};
 const go=(...es)=>{expStart();CRS.ex.t='b';fight(es);G.es.forEach(e=>{e.act={n:'x',ops:[]}});P.bl=0;return G.es[0]};
 const put=(id,o,l=0)=>{const c=mk(id,o),L=Z.lane[l];move(c,'lane',l);L.unshift(L.pop());while(L.length>3)move(L[L.length-1],'deck');return c};
 // 最初の4体
 ok('最初の4体: 星2ずつ・HP100・攻撃150・防御150',[0,1,2,3].every(i=>UNITS[i].star==6&&val(CH[i].hp)==100&&val(CH[i].atk)==150&&val(CH[i].def)==150),[0,1,2,3].map(i=>[UNITS[i].star,val(CH[i].hp),val(CH[i].atk),val(CH[i].def)]));
 ok('種族値は下がっている・ほかの種族はそのまま',val(SPECIES[0].hp)==88&&val(SPECIES[0].atk)==132&&val(SPECIES[4].hp)==100&&UNITS[4].star==0);
 {CRS=null;G=null;const o=saveAll();o.units.forEach(u=>{u.star=0;u.mul={hp:1,atk:1,def:1}});o.units[0].gr={...(o.units[0].gr||{lv:0,ns:{hp:0,atk:0,def:0},cl:{},cc:{},cs:0,npv:2}),lv:3};loadAll(o);ok('前のセーブを読んでも同じ値になる・レベルは残る',UNITS[1].star==6&&val(CH[1].atk)==150&&UNITS[4].star==0&&UNITS[0].gr.lv==3&&val(CH[0].hp)>100,[UNITS[1].star,val(CH[1].atk),val(CH[0].hp)]);UNITS[0].gr.lv=0;grApply(0);const q=saveAll();loadAll(q);ok('もう一度読んでも重ならない',val(CH[0].atk)==150&&UNITS[0].star==6)}
 // カード
 const e=go('BR');e.hp=e.mhp=9000;
 {const u=(id,o)=>fx(mk(id,o));ok('ライトニングボルト: 弱化3ターン',T.lbolt.ops[1][3]==3);await useCard(mk('aqua',2));ok(NB?'王水: 被ダメージ増加20%を1・2・3ターン(合計60%)':'王水: Lv1〜5を1ターンずつ',e.st.lv.ddown.map(x=>x.L+'x'+x.t).join()==(NB?'2x1,2x2,2x3':'1x1,2x1,3x1,4x1,5x1'),e.st.lv);e.st.lv={};await useCard(mk('aquaP',2));ok('王水＋: 1ターンずつ長い',e.st.lv.ddown.map(x=>x.L+'x'+x.t).join()==(NB?'2x2,2x3,2x4':'1x2,2x2,3x2,4x2,5x2'));e.st.lv={}}
 {const r=(a,b)=>T[b].pw[0]/T[a].pw[0];ok('強化版の倍率',r('crash','crashP')==1.5&&r('hardCrash','hardCrashP')==1.5&&r('jab','jabP')==2&&r('dfS','dfSP')==1.3&&r('dfL','dfLP')==1.3&&T.tackleP.blm==.6&&T.uturnP.co==0&&r('rain','rainP')==1.5,[r('crash','crashP'),T.tackleP.blm])}
 {G.p3=0;await useCard(mk('dfL',0));ok('逃避行: コスト2も数える',G.p3==1);P.bl=0;const c=mk('escape',2),d=mk('escapeP',2);await useCard(c);toUsed(c);await useCard(d);toUsed(d);ok('逃避行: 使い捨て・強化版は捨て札へ',c.z=='gone'&&d.z=='disc'&&P.bl>0,[c.z,d.z,P.bl]);const f=mk('escape',2);toDisc(f);ok('逃避行: 捨てられても消えない',f.z=='disc')}
 {go('BR');const v=pow(V(150),V(120)),b=[];await useCard(mk('jumpP',3));b.push(P.bl);for(let i=0;i<3;i++){start();b.push(P.bl)}ok('ジャンプ＋: 3ターン続けてバリア18',b.join()==[v,v,v,0].join()&&v==18,b);await useCard(mk('jump',3));start();const x=P.bl;start();ok('ジャンプ: 2ターン目まで',x==15&&P.bl==0,[x,P.bl]);ok('ジャンプ＋の文',/このあと2ターンの間/.test(fx(mk('jumpP',3))),fx(mk('jumpP',3)))}
 {const E=go('BR');E.hp=E.mhp=9000;const c=put('rocketP',3),a=Z.lane[2][1]=Object.assign(mk('poke',0),{z:'lane',col:2});G.en=6;A('t',0,'u');for(let k=0;k<50&&!TP;k++)await W();ok('ロケットパンチ＋: 選ぶ画面・使い捨て付きは選べない',TP&&TP.cards.includes(a)&&TP.cards.every(q=>!q.en.includes('exhaust')),TP&&TP.cards.length);const h=E.hp;tpEnd([TP.cards.indexOf(a)]);await wait();ok('選んだカードに使い捨て・320の攻撃',a.en.includes('exhaust')&&h-E.hp==48,[a.en,h-E.hp]);ok('文',/フィールドから選んだカード1枚に使い捨てを付与する/.test(fx(mk('rocketP',3))),fx(mk('rocketP',3)));
  const d=put('rocketP',3);G.en=6;A('t',0,'u');for(let k=0;k<50&&!TP;k++)await W();tpCancel();await wait();ok('やめると元に戻る',G.en==6&&d.z=='lane',[G.en,d.z])}
 {go('BR');const c=put('flipP',2),a=Z.lane[3][2];A('t',0,'u');for(let k=0;k<50&&!TP;k++)await W();ok('スルースキル＋: 3段目も選べる',!!TP&&TP.cards.includes(a));tpEnd([TP.cards.indexOf(a)]);await wait();ok('捨てられる・維持は付かない',a.z=='disc'&&!T.flipP.en,[a.z,T.flipP.en])}
 {ok('強化の枚数: 通常攻撃・防御・防御大は2枚、ほかは1枚',['poke','dfS','dfL'].every(id=>upMax(id)==2)&&['brace','jab','tackle'].every(id=>upMax(id)==1));ok('店の強化の値段25',val(SHOP.price.up)==25)}
 // 敵
 {const s=go('spider');P.hp=maxHp();P.bl=0;OPS.hit({c:mk('poke',0),e:s},'敵');const a=maxHp()-P.hp;addSt(s,'acUp',1);P.hp=maxHp();OPS.hit({c:mk('poke',0),e:s},'敵');ok('スパイダラスの反撃 10・バフ中19',a==10&&maxHp()-P.hp==19,[a,maxHp()-P.hp])}
 {const m=go('merry');ok('メリーバッド: HP115・攻撃25(本体は165・45)',m.mhp==(T.houshi?115:165)&&eatk(m,m.acts[0])==(T.houshi?25:45));m.hp=10;start();ok('再生は半分',m.hp==10+rd(m.mhp/2),m.hp)}
 {const b=go('BR');b.act=b.acts[0];aimSet();render();const n=b.aim.length;ok('引き裂き: 3枚に赤枠',n==Math.min(3,LVL().flatMap(L=>L.slice(1)).filter(c=>c.cat=='オフェンス').length)&&(app().match(/ aim/g)||[]).length==n,n)}
 {const s=go('SU');s.fired=0;s.bag=s.nx=s.last=null;s.bn=0;const seq=[];for(let i=0;i<41;i++){roll1(s);seq.push(s.act.id);s.last=s.act;if(s.act.nx)s.nx=s.act.nx}let i=1,good=seq[0]=='s1';const bag=(n)=>{const q=seq.slice(i,i+n);i+=n;return q};for(let k=0;k<4;k++){const a=bag(3),b=bag(5);if(a.some(x=>x=='s4'||x=='s5')||b.filter(x=>x=='s4').length!=1||b[b.indexOf('s4')+1]!='s5')good=0}ok('SU: 偶数番目の袋にだけ チャージ→一斉召喚',!!good,seq);
  G.es=[s];await run(s.acts[4].ops,{c:s.acts[4],e:s,en:1});ok('一斉召喚で3体・3体を超えない',G.es.length==4);await run(s.acts[4].ops,{c:s.acts[4],e:s,en:1});ok('超えない',G.es.length==4);s.act=s.acts[3];render();ok('チャージの予告',/チャージ 次のターン、召喚体を一気に呼ぶ/.test(app())&&!/undefined|NaN/.test(app()))}
 // 付与の文字
 {go('KR');const c=put('poke',0);c.en.push('costUp1','dmgDn2');render();const h=clF(c);ok('付与は短く赤い文字',/<b class="bad">2E<\/b>/.test(h)&&/<b class="bad">コスト\+1<\/b>/.test(h)&&/<b class="bad">ダメージ−20%<\/b>/.test(h),h);ok('長押しの説明も出る',/コストが1増える/.test(cdHtml(c,true))&&/20%減る/.test(cdHtml(c,true)))}
 // 固定表示
 {const st=()=>{const q=document.querySelector('.stk');return q&&getComputedStyle(q).position=='sticky'&&/HP \d+\/\d+/.test(q.textContent)&&/養貨 \d+/.test(q.textContent)};const bad=[];expStart();CRS.coin=77;mapUI();if(!st())bad.push('map');CRS.ex.t='shop';CRS.shop=null;shopUI();if(!st())bad.push('shop');CRS.shop.rmv=1;shopUI();{const a=document.getElementById('app');if(getComputedStyle(a).overflowY=='auto'){a.insertAdjacentHTML('beforeend','<div style="height:3000px;flex:none"></div>');a.scrollTop=400;if(a.scrollTop<300)bad.push('動かない')}else{a.style.minHeight='3000px';window.scrollTo(0,400)}}const y=document.querySelector('.stk').getBoundingClientRect().top;if(!st()||Math.abs(y)>1||!/カード除去/.test(document.querySelector('.stk').textContent))bad.push('rm'+y);document.querySelector('.stk button').click();if(CRS.shop.rmv||!/ボタマーチャ/.test(app()))bad.push('back');restUI();if(!st())bad.push('rest');restUI(1);if(!st())bad.push('restUp');CRS.shop=null;CRS.ev={id:'depot'};evUI();if(!st())bad.push('ev');ok('店・除去・休憩所・強化・イベント・マップで、HPと養貨が上に残る',!bad.length,bad);window.scrollTo(0,0);document.getElementById('app').style.minHeight='';
  expStart();CRS.ex.t='b';fight(['B']);G.es[0].hp=0;G.es[0].dead=1;A('z');await wait();render();const t=document.querySelector('.ovt');ok('報酬の画面でも残る',t&&/HP/.test(t.textContent)&&/養貨/.test(t.textContent)&&getComputedStyle(t).position=='fixed',app().slice(-300))}
 return out}],
['弱い敵・マップ・戦闘画面',async()=>{const out=[];const ok=(n,c,x)=>out.push((c?'OK  ':'NG  ')+n+(x!==undefined&&!c?' → '+JSON.stringify(x):''));
 FX.speed=Object.keys(FX.sc).find(k=>!FX.sc[k])||FX.speed;const app=()=>document.getElementById('app').innerHTML.replace(/<wbr>/g,''),W=()=>new Promise(r=>setTimeout(r,2)),act=async(...a)=>{A(...a);for(let k=0;k<300&&busy;k++)await W()},go=(...es)=>{expStart();CRS.ex.t='b';fight(es);return G.es[0]};
 // マップ
 ok('1層は 弱3・前半3・後半3、2・3層は今まで通り',[1,2,3].map(l=>Array.from({length:exRows(l)},(_,f)=>exHalf(f,l)).join('')).join()=='wwwfffbbb,ffffbbbb,ffffbbbb',[1,2,3].map(l=>Array.from({length:exRows(l)},(_,f)=>exHalf(f,l)).join('')));
 {const bad=[],W0=new Set(),kinds=EXP.enc[1].w.map(a=>a.join());for(let k=0;k<150;k++){const M=genMapEs(1);if(M.length!=11||M[9][0].t!='rest'||M[10][0].t!='boss')bad.push('段'+M.length);const c=t=>M.flat().filter(n=>n.t==t).length;{const E=T.obsid?1:0;if(c('sw')!=3||c('shop')!=3+E||c('rest')!=2+E)bad.push('数');const fr=M.slice(0,5).flat(),k=t=>fr.filter(n=>n.t==t).length;if(M.slice(0,3).flat().some(n=>['sw','shop','rest'].includes(n.t))||k('sw')||k('shop')!=E||k('rest')!=E)bad.push('早い')}if(genMapEs(2).length!=10)bad.push('2層')}for(let i=0;i<200;i++)W0.add(exEnc(()=>'B',1,'w',()=>0,1).join());ok('1層のマップ: 1段多く、前半の店と休憩は1つずつ・弱い敵の所には無い',!bad.length,bad.slice(0,5));ok('弱い敵は5組・全部出る',W0.size==(T.houshi?7:5)&&kinds.every(k=>W0.has(k)),[...W0])}
 {const o=EXP.show,bad=[];for(let i=0;i<20;i++){expStart();const e=CRS.ex;e.M[0].forEach(n=>{if(n.t=='b'&&!EXP.enc[1].w.some(w=>w.join()==n.es.join()))bad.push(n.es)})}ok('遠征の最初は弱い敵',!bad.length,bad)}
 {const sY=()=>window.scrollY+document.getElementById('app').scrollTop,cam=typeof MC!='undefined';   // 横画面の版は、#app の中が動く。地図をカメラで見る版(cam)は、スクロールの代わりに「次に選ぶスポットが全部見えているか」を見る
   const see=()=>{if(!cam)return sY()>0;const w=rc(document.body),t=rc(document.querySelector('.stk')),b=rc(document.querySelector('.mpT')),q=[...document.querySelectorAll('.nd.go')];return q.length>0&&q.every(e=>{const r=rc(e);return r.left>=0&&r.top>=t.bottom-2&&r.right<=w.width&&r.bottom<=w.height&&!(r.left<b.right&&r.bottom>b.top&&r.right>b.left&&r.top<b.bottom)})},
    hid=()=>{const s=document.querySelector('.mpS'),e=document.querySelector('.nd.on:not(.mpS .nd)');return !s||!e||rc(e).right>rc(s).left};
   expStart();const y=sY(),n=CRS.ex.M[0].findIndex(q=>q.t=='b');ok('マップは次に選ぶ段まで動く',see(),y);exSel(0,n);ok(cam?'選んだスポットが説明に隠れない':'スポットを選んでも動かない',cam?!hid():sY()==y,[y,sY()]);exEnter(n);nextStage();ok('スポットに入ると画面の一番上から',sY()==0&&!!G,sY());home();expStart();ok('もう一度始めても、次に選ぶ段まで動く',see());home();ok('ホームも一番上から',sY()==0)}
 // 弱い敵
 for(const [id,hp,mx] of (T.obsid?[['koro',110,17],['hari',90,27],['nemu',140,31],['nume',120,20]]:[['koro',110,15],['hari',90,24],['nemu',140,28],['nume',120,18]])){const e=go(id);const seen=new Set();let top=0;for(let t=0;t<8;t++){P.hp=maxHp();P.bl=0;P.st={};seen.add(e.act.n);const h=P.hp;render();if(/undefined|NaN/.test(app()))top=999;await act('e');top=Math.max(top,h-P.hp)}ok('弱い敵 '+e.n+': HP'+hp+'・最大'+mx+'ダメージ・行動2種',e.mhp==hp&&top==mx&&seen.size==2,[e.mhp,top,[...seen]])}
 {const e=go('nemu');ok('ネムリダケ: 最初は寝ている',e.act.ops.length==0);ok('スカウトもできる',scCand().map(c=>c.id).join()=='nemu')}
 {const pool=EPT.pool,mkp=(...ids)=>{expStart();CRS.ex.t='sw';const r0=EPT.n;EPT.n=ids.length;EPT.pool=ids;let e;for(let k=0;k<500;k++){fight(['party']);e=G.es[0];if(e.members.map(m=>m.id).sort().join()==[...ids].sort().join())break}EPT.n=r0;EPT.pool=pool;return e};
  {const e=mkp('cult','B','merry','spider'),V0=eviews(e),c=V0.find(v=>v.id=='cult'),r=[];for(let t=0;t<6;t++){P.hp=maxHp();P.bl=0;r.push(eatk(c,c.acts[0]));await act('e')}ok('敵パーティ: エクストリー本人だけが上がり、3回で止まる',V0.filter(v=>v.id!='cult').every(v=>!v.xa)&&c.xa==480&&r.join()=='21,37,53,69,69,69',[r,V0.map(v=>[v.id,v.xa])]);render();ok('敵パーティ: 誰の効果かが出る',/エクストリー ハイ・ヴォルテージ/.test(app()))}
  {const e=mkp('volta','merry'),v=eviews(e).find(q=>q.id=='volta'),b=v.acts.find(a=>a.id=='v3');e.bl=0;await run(b.ops,{c:b,e:v,en:1});ok('敵パーティのボルタ: バリア100・攻撃30',e.bl==100&&eatk(v,v.acts.find(a=>a.id=='v2'))==30,[e.bl,eatk(v,v.acts.find(a=>a.id=='v2'))]);e.hp=10;emit('turnStart');ok('敵パーティのメリーバッド: 回復15',e.hp==25,e.hp)}
  {const e=go('volta');const b=e.acts.find(a=>a.id=='v3');e.bl=0;await run(b.ops,{c:b,e,en:1});ok('1体で出るボルタは今まで通り',e.bl==400&&eatk(e,e.acts.find(a=>a.id=='v2'))==30,e.bl)}}
 // カード
 ok('電荷分離はレア・1枚',isLab(T.thunderUp,'レア')&&rewSets(true).some(s=>s.id=='thunderUp'&&val(s.n)==1)&&!rewSets(false).some(s=>s.id=='thunderUp'));if(!T.bite)ok('盟約は出ない',![0,1,2,3].some(o=>appear('focus',o)));ok('タックルは報酬に出る',rewSets(false).some(s=>s.id=='tackle'));
 ok('パッシブスキルとひらめきは1枚',rewSets(false).filter(s=>T[s.id].pas||s.id=='inspire').every(s=>val(s.n)==1)&&rewSets(false).some(s=>T[s.id].pas));ok('百式＋はコスト1・ライトニングボルト＋は弱化Lv3だけ',T.centiP.co==1&&T.lboltP.pw[0]==T.lbolt.pw[0]&&T.lboltP.ops[1][2]==3&&T.lboltP.ops[1][3]==3);
 {let bad=0;for(let i=0;i<60;i++)if(mkBossRew(3).some(r=>T[r.id].upOf&&r.n>2))bad++;ok('ボス報酬の強化済みセットは2枚まで',!bad)}
 // 戦闘画面
 {const e=go('BR','KR');G.es[1].act=G.es[1].acts[0];e.act=e.acts[2];P.bl=20;(P.pb=P.pb||[]).push({n:5,t:9});G.en=4;e.bl=30;e.hp=100;render();const q=s=>document.querySelector(s),en=[...document.querySelectorAll('[data-en]')];
  ok('スタミナの円: 6つに分かれ、4つ光る',document.querySelectorAll('.pie path').length==6&&[...document.querySelectorAll('.pie path')].filter(p=>p.getAttribute('fill')=='#f0a000').length==4&&q('.pie text').textContent=='4');
  ok('自分の盾とHPのバー',q('.hd .shd b').textContent=='25'&&q('.hd .hpb span').textContent=='HP '+P.hp+'/'+maxHp());const w=[...document.querySelectorAll('.hd .hpb u,.hd .hpb i')].map(x=>parseFloat(x.style.width));ok('このターンに減る見込みが斜線で出る',w.length==2&&Math.abs(w[0]-w[1]-(eTotal()-25)/maxHp()*100)<.1,[w,eTotal()]);
  ok('敵の攻撃は大きい数字・盾・HPのバー',en[0].querySelector('.it .ia').textContent=='42×2'&&en[0].querySelector('.shd b').textContent=='30'&&/^3[89]/.test(en[0].querySelector('.hpb i').style.width),en[0].innerHTML.slice(0,200));ok('攻撃しない行動は種類の印',!en[1].querySelector('.ia')&&!!en[1].querySelector('.id'));G.en=8;render();ok('最大を超えたスタミナは分割が増える',document.querySelectorAll('.pie path').length==8);G.en=0;render();ok('0でも表示が崩れない',q('.pie text').textContent=='0'&&!/undefined|NaN/.test(app()))}
 {const bad=[];for(const id of Object.keys(ENEMY).filter(k=>!ENEMY[k].tut&&k!='A')){const e=go(id);for(const v of eviews(e))for(const a of v.acts||[]){v.act=a;render();if(/undefined|NaN/.test(app()))bad.push(id+':'+a.n)}}ok('全部の敵の全部の行動で、印がちゃんと出る',!bad.length,bad)}
 // 除去
 {expStart();CRS.ex.t='shop';CRS.coin=100;shopUI();CRS.shop.rmv=1;shopUI();const n=CRS.deck.length;rmPick(0);const o=()=>document.getElementById('ovRm');const ra=T.obsid?10:20,rb=T.obsid?15:30;ok('除去の確認に値段',RegExp('養貨 '+ra).test(o().innerHTML));o().querySelectorAll('button')[0].click();ok('やめると減らない',CRS.deck.length==n&&CRS.coin==100);rmPick(0);o().querySelectorAll('button')[1].click();ok('1枚除去・ページに残る・値段が上がる',CRS.deck.length==n-1&&CRS.coin==100-ra&&!!CRS.shop.rmv&&app().includes('養貨 '+rb)&&!!document.querySelector('.dg'));rmPick(0);o().querySelectorAll('button')[1].click();ok('続けて除去できる',CRS.deck.length==n-2&&CRS.coin==100-ra-rb);[...document.querySelectorAll('#app button')].filter(b=>/戻る/.test(b.textContent)).pop().click();ok('戻ると商品欄',!CRS.shop.rmv&&/カード除去/.test(app()));ok('店の強化は1枠',CRS.shop.filter(x=>x.t=='up').length==1);CRS.coin=5;CRS.shop.rmv=1;shopUI();ok('養貨が足りないと選べない',[...document.querySelectorAll('.dg .c')].every(b=>b.disabled))}
 return out}],
['ユーザー案のカード10種(12-26)',async()=>{const out=[];const ok=(n,c,x)=>out.push((c?'OK  ':'NG  ')+n+(x!==undefined&&!c?' → '+JSON.stringify(x):''));
 if(typeof T=='undefined'||!T.bite)return ['OK  この版には無い'];   // 横画面版だけの確認
 FX.speed=Object.keys(FX.sc).find(k=>!FX.sc[k])||FX.speed;
 const vl=x=>typeof x=='number'?x:val(x);
 const act=(...a)=>new Promise(r=>{A(...a);let n=0;const t=setInterval(()=>{if(TP)tpEnd(TP.mode=='enemy'?alive()[0]:TP.pk?TP.cards.map((c,i)=>i).slice(0,TP.n):0);if(!busy){clearInterval(t);r()}else if(++n>500){clearInterval(t);out.push('NG  止まった: '+a);r()}},2)});   // 選択が出たら、最初の候補で答える
 const bt=(...es)=>{expStart();CRS.ex.t='b';FIGHT.t={n:'t',es};init('t');G.en=20;G.es.forEach(e=>{e.hp=e.maxHp=5000;e.bl=0});Z.lane.forEach((L,j)=>L.forEach((c,i)=>{L[i]=Object.assign(mk('dfS',0),{z:'lane',col:j})}))};
 const put=(j,id,o=0,k=0)=>{const c=Object.assign(mk(id,o),{z:'lane',col:j});Z.lane[j][k]=c;return c},atk=o=>statv(o,'atk'),dm=async(j,e=G.es[0])=>{const h=e.hp;PRE=e;await act('t',j,'u');return h-e.hp};
 const own={0:['focus','beast','roar','sutemi','weight','hunt','closeIn'],1:['bite','stormWind','discharge']},all=[...own[0],...own[1]];
 ok('出るキャラ: レイヨー7種・コーデンス3種だけ',all.every(id=>[0,1,2,3].every(o=>appear(id,o)==!!(own[o]||[]).includes(id))));
 ok('最初のデッキには無い',[0,1,2,3].every(o=>!SPECIES[o].cards.some(c=>all.includes(c[0])||all.includes(c[0].replace(/P$/,'')))));
 ok('セット枚数',all.every(id=>{const s=rewSets(false).find(s=>s.id==id);return s&&val(s.n)==(['focus','roar','hunt','closeIn','stormWind'].includes(id)?2:3)}),rewSets(false).filter(s=>all.includes(s.id)).map(s=>[s.id,val(s.n)]));
 ok('コモン・ラベルなし・強化版あり',all.every(id=>T[id].lab.join()=='コモン'&&T[id+'P']&&!appear(id+'P',0)&&!appear(id+'P',1)));
 ok('コスト',all.map(id=>vl(T[id].co)).join()=='1,1,1,2,2,1,0,1,6,0'&&all.map(id=>vl(T[id+'P'].co)).join()=='1,1,1,2,2,0,0,1,8,0',all.map(id=>[vl(T[id].co),vl(T[id+'P'].co)]));
 ok('分類',all.map(id=>T[id].cat[0]).join('')=='アオアデオアオオオオ',all.map(id=>T[id].cat));
 // 盟約
 if(!T.obsid){bt('B');put(0,'poke');const b=await dm(0);bt('B');put(0,'focus');put(1,'focus');put(2,'poke');put(3,'poke');const add=amt(Z.lane[0][0],false);await act('t',0,'u');ok('盟約: 技威力130分',add==rd(atk(0)*1.3)||Math.abs(add-atk(0)*.1*1.3)<1,[add,atk(0)]);
  await act('t',1,'u');ok('盟約: 重ねると足し算',P.st.nx.focus==add*2,P.st.nx);ok('盟約: 状態に量が出る',meSt().some(t=>t.includes('盟約')&&t.includes('+'+add*2)),meSt());const T0=G.turn;await act('e');G.en=20;ok('盟約: ターンをまたいで残る',G.turn==T0+1&&P.st.nx.focus==add*2);
  put(0,'dfS');await act('t',0,'u');ok('盟約: 防御では減らない',!!P.st.nx);G.es[0].bl=0;P.st=Object.assign({},{nx:P.st.nx});put(0,'poke');const d=await dm(0);ok('盟約: 次のオフェンスに乗る',d==b+add*2,[d,b,add]);ok('盟約: 使うと消える',!P.st.nx);
  bt('B');put(0,'rend');const r1=await dm(0);bt('B');put(0,'focus');put(1,'rend');await act('t',0,'u');const r2=await dm(1);ok('盟約: 2回攻撃は2回とも',r2==r1+add*2,[r1,r2]);
  bt('B');put(0,'closeIn');put(1,'focus');await act('t',1,'u');await act('t',0,'u');ok('盟約: 攻撃しないオフェンスでは消えない',!!P.st.nx);ok('盟約＋は多い',amt(mk('focusP',0),false)>amt(mk('focus',0),false))}
 else if(typeof xdN=='undefined')await (async()=>{bt('B','B');put(0,'poke');const b=await dm(0);bt('B','B');G.es.forEach(e=>e.hp=e.mhp=900);const f=put(0,'focus');await act('t',0,'u');ok('盟約: 追加ダメージ20・使い捨て',P.st.xd==20&&f.z=='gone'&&xdAdd(mk('focus',0))==0,P.st);
  ok('盟約: 状態に量が出る',meSt().includes('追加ダメージ+20')&&/追加ダメージ/.test(uiBuff()),meSt());put(1,'dfS');await act('t',1,'u');ok('盟約: オフェンス以外では無くならない',P.st.xd==20);await act('e');ok('盟約: ターンをまたいで残る',P.st.xd==20);G.en=20;G.es.forEach(e=>e.bl=0);
  put(0,'focusP');await act('t',0,'u');ok('盟約: 重ねると足し算・＋は30',P.st.xd==50,P.st.xd);put(1,'poke');{const d=await dm(1);ok('盟約: 次のオフェンスに乗る',d==b+50,[d,b])}ok('盟約: オフェンスを1枚使うと無くなる',!P.st.xd);put(1,'poke');ok('盟約: 2枚目には乗らない',await dm(1)==b);
  P.st={xd:20};put(0,'rend');const r0=amt(mk('rend',0),false);ok('追加ダメージ: 2回攻撃は2回とも',await dm(0)==r0*2&&r0==rd(atk(0)/10*.7)+20,r0);
  P.st={xd:20,lv:{up:[{L:5,t:9}]}};put(1,'poke');ok('追加ダメージ: 増強は足した分にかからない',await dm(1)==rd(atk(0)/10*1.5)+20);P.st={xd:20};lvAdd(G.es[0],'ddown',5,9);put(1,'poke');ok('追加ダメージ: 敵の被ダメージ増加は足した分にもかかる',await dm(1)==rd((b+20)*1.5));
  P.st={xd:20};ok('追加ダメージ: アクティブスキルとディフェンスには乗らない',!xdAdd(mk('sokuchaku',1))&&!xdAdd(mk('dfS',0)));
  OPS.xd({en:1,e:G.es[0]},7,'敵');ok('追加ダメージ: 敵にも付けられ、敵の分は残る',eatk(G.es[0],{pw:V(100)})==36+7,eatk(G.es[0],{pw:V(100)}))})();
 else await (async()=>{bt('B');put(0,'poke');const b=await dm(0),n=xdN(mk('focus',0));bt('B');const f=put(0,'focus');await act('t',0,'u');ok('盟約: 技威力25分の追加ダメージ・使い捨て',P.st.xd==n&&n==pow(V(atk(0)),V(25))&&f.z=='gone',[P.st.xd,n]);
  ok('盟約: 状態に量が出る',meSt().includes('追加ダメージ+'+n)&&/追加ダメージ/.test(uiBuff()),meSt());for(let i=0;i<2;i++){put(1,'poke');const d=await dm(1);ok('追加ダメージ: 使ってもなくならない'+i,d==b+n,[d,b,n])}
  put(0,'focusP');await act('t',0,'u');const m=P.st.xd;ok('追加ダメージ: 重ねると足し算・強化版は多い',m==n+xdN(mk('focusP',0))&&xdN(mk('focusP',0))>n,m);await act('e');G.en=20;G.es[0].bl=0;P.st={xd:m};put(1,'poke');ok('追加ダメージ: ターンをまたいで残る',await dm(1)==b+m);
  put(0,'rend');const r0=amt(mk('rend',0),false);ok('追加ダメージ: 2回攻撃は2回とも',await dm(0)==r0*2&&r0==rd(atk(0)/10*.7)+m,r0);
  P.st={xd:m,lv:{up:[{L:5,t:9}]}};put(1,'poke');ok('追加ダメージ: 増強は足した分にかからない',await dm(1)==rd(atk(0)/10*1.5)+m);P.st={xd:m};lvAdd(G.es[0],'ddown',5,9);put(1,'poke');ok('追加ダメージ: 敵の被ダメージ増加は足した分にもかかる',await dm(1)==rd((b+m)*1.5));
  ok('追加ダメージ: アクティブスキルとディフェンスには乗らない',!xdAdd(mk('sokuchaku',1))&&!xdAdd(mk('dfS',0))&&amt(mk('dfS',0),true)==pow(V(statv(0,'def')),V(100)));put(0,'fall',2);await act('t',0,'u');ok('追加ダメージ: 墜落でなくなる(バフ)',!P.st.xd);
  OPS.xd({en:1,e:G.es[0]},7,'敵');ok('追加ダメージ: 敵にも付けられる',eatk(G.es[0],{pw:V(100)})==36+7,eatk(G.es[0],{pw:V(100)}))})()
 // ビーストバースト・全身硬化
 bt('B','B');{put(0,'beast');const h=P.hp,a=amt(Z.lane[0][0],false),q=G.es.map(e=>e.hp);await act('t',0,'u');ok('ビーストバースト: HP3%を失い全体に',h-P.hp==rd(maxHp()*(T.obsid?.03:.015))&&G.es.every((e,i)=>q[i]-e.hp==a)&&vl(T.beast.pw[0])==220,[h-P.hp,a]);
  put(0,'beastP');const h2=P.hp;await act('t',0,'u');ok('ビーストバースト＋: HP8%',h2-P.hp==rd(maxHp()*(T.obsid?.08:.04))&&vl(T.beastP.pw[0])==600,h2-P.hp)}
 bt('B');{const c=put(0,'sutemi'),h=P.hp,a=amt(c,true);await act('t',0,'u');ok('全身硬化: HP3%を失いバリア',h-P.hp==rd(maxHp()*.03)&&P.bl==a&&vl(T.sutemiP.pw[0])==500,[h-P.hp,P.bl,a])}
 // 魂吼・懐へ
 bt('B','B');{const c=put(0,'roar');PRE=G.es[1];await act('t',0,'u');ok('魂吼: 選んだ敵に弱化Lv4・使い捨て',lvTop(G.es[1],'down')==4&&!lvTop(G.es[0],'down')&&c.z=='gone'&&vl(T.roarP.ops[1][2])==5,[lvTop(G.es[1],'down'),c.z])}
 bt('B');{put(0,'closeIn');await act('t',0,'u');ok('懐へ: 増強Lv4と被ダメージ増加Lv4',lvTop(P,'up')==4&&lvTop(P,'ddown')==4&&LVT.up[6]>LVT.up[4]&&T.closeInP.ops.every(q=>vl(q[2])==6));await act('e');ok('懐へ: 次のターンも残る',lvTop(P,'up')==4);await act('e');ok('懐へ: 2ターンで消える',!lvTop(P,'up')&&!lvTop(P,'ddown'))}
 // ウエイトショット
 bt('B');{const c=put(0,'weight'),n=ownN(c);staSync(c);const wk=T.obsid?2:5;ok('ウエイトショット: 100+'+wk+'×枚数',val(c.pw[0])==100+wk*n&&n>=CRS.deck.length,[val(c.pw[0]),n]);const a=amt(c,false),d=await dm(0);ok('ウエイトショット: 表示と同じダメージ',d==a,[d,a]);const w=put(1,'weight');const n1=ownN(w);Z.disc.push(Object.assign(mk('junk',0),{z:'disc'}));staSync(w);ok('ウエイトショット: 増えたカードも数える',val(w.pw[0])==100+wk*(n1+1),val(w.pw[0]));Z.disc.pop();Z.disc.pop();staSync(w);ok('ウエイトショット: 消えたカードは数えない',val(w.pw[0])==100+wk*(n1-1))}
 // 狩りの執念
 bt('B');{put(0,'hunt');const a=put(1,'dfS'),b=put(1,'flip',0,1),c=put(1,'poke',0,2);put(2,'poke');A('t',0,'u');await new Promise(r=>setTimeout(r,20));ok('狩りの執念: 1段目がオフェンスのレーンは選べない',!!TP&&TP.cards.includes(a)&&!TP.cards.some(x=>x.cat=='オフェンス'));tpTap(document.querySelector('#app [data-uid="'+a.uid+'"]'));const b2=[...document.querySelectorAll('#tpSkip button')].find(x=>x.textContent.includes('決定'));if(TP&&b2)b2.click();await new Promise(r=>setTimeout(r,40));
  ok('狩りの執念: オフェンスの手前まで捨てる',a.z=='disc'&&b.z=='disc'&&c.z=='lane'&&Z.lane[1][0]==c&&!busy,[a.z,b.z,c.z]);ok('狩りの執念: 段は埋まる',Z.lane[1].length==val(CFG.rows))}
 bt('B');{[0,1,2,3,4].forEach(j=>put(j,'poke'));const h=put(0,'hunt'),e=G.en;Z.lane[0][1]=Object.assign(mk('poke',0),{z:'lane',col:0});await act('t',0,'u');ok('狩りの執念: 捨てられる列が無ければ使わない',h.z=='lane'&&G.en==e)}
 // 噛みつき
 bt('B','B','B');{put(0,'bite',1);const d=await dm(0,G.es[1]);ok('噛みつき: 最初は選べる',d>0);const c=put(0,'bite',1),q=put(1,'biteP',1),h=G.es.map(e=>e.hp);ok('噛みつき: 2回目は選ばない',!needsTgt(c)&&!needsTgt(q));PRE=G.es[0];await act('t',0,'u');ok('噛みつき: 最初の敵だけに当たる',G.es[0].hp==h[0]&&G.es[1].hp<h[1]&&G.es[2].hp==h[2],G.es.map((e,i)=>h[i]-e.hp));
  ok('噛みつき: 今の相手が説明に出る',withP(()=>fx(q)).includes(G.es[1].n));G.es[1].hp=0;G.es[1].dead=1;const z=G.en;ok('噛みつき: 相手を倒した後は使えない',!canUse(q));await act('t',1,'u');ok('噛みつき: 使えない時はスタミナも減らない',q.z=='lane'&&G.en==z&&!!G.msg);bt('B','B');ok('噛みつき: 次の戦闘では選び直せる',needsTgt(put(0,'bite',1)));ok('噛みつき＋は225',vl(T.biteP.pw[0])==225)}
 // 雷風
 bt('B','B');{const c=put(4,'stormWind',1);ok('雷風: 6',cost('take',c)==6);put(0,'poke');await act('t',0,'u');ok('雷風: オフェンス1枚で5',cost('take',c)==5,cost('take',c));put(0,'dfS');await act('t',0,'u');ok('雷風: 防御では減らない',cost('take',c)==5);for(let i=0;i<7;i++){put(0,'poke');await act('t',0,'u')}ok('雷風: 0より下にならない',cost('take',c)==0);const e=G.en,q=G.es.map(x=>x.hp);await act('t',4,'u');ok('雷風: 0で使えて全体に当たる',G.en==e&&G.es.every((x,i)=>x.hp<q[i]));const p=put(4,'stormWindP',1);await act('e');ok('雷風: 次のターンは戻る',cost('take',put(4,'stormWindP',1))==8)}
 // 自然放電
 bt('B','B');{const c=put(0,'discharge',1),a=amt(c,false),e=G.en;await act('t',0,'u');ok('自然放電: 使えない',c.z=='lane'&&G.en==e);await act('t',0,'h');ok('自然放電: ストックできない',c.z=='lane'&&!Z.hand.includes(c));const q=G.es.map(x=>x.hp),k=(G.tc||{})['オフェンス']||0;await act('e');ok('自然放電: スライドで全体に当たる',c.z=='disc'&&G.es.every((x,i)=>q[i]-x.hp==a),[c.z,G.es.map((x,i)=>q[i]-x.hp),a]);
  const d=put(0,'discharge',1),q2=G.es.map(x=>x.hp);G.en=20;put(1,'hunt');put(0,'flip');put(2,'discharge',1);const f=Z.lane[2][0];toDisc(f);emit('effDisc',f);refill(2);ok('自然放電: 効果で捨てた時は出ない',G.es.every((x,i)=>x.hp==q2[i]));
  const g=put(3,'discharge',1);g.en=[...g.en,'bomb'];toDisc(g);await bomb(g);ok('自然放電: 誘爆でもプレイされない',G.es.every((x,i)=>x.hp==q2[i]));const h=put(4,'discharge',1);await playFree(h);ok('自然放電: ほかのカードからもプレイされない',h.z=='lane'&&G.es.every((x,i)=>x.hp==q2[i]))}
 bt('B');{put(0,'discharge',1);G.es[0].hp=1;await act('e');ok('自然放電: 倒せばその場で勝ち',G.over=='勝利!'&&P.hp==maxHp(),[G.over,P.hp])}
 // 面と詳細に、部品の名前がそのまま出ていない
 {const bad=[];all.flatMap(id=>[id,id+'P']).forEach(id=>{const t=withP(()=>fx(mk(id,0))+cdHtml(mk(id,0),true)+cdBig(mk(id,0))).replace(/<[^>]*>/g,'');if(/undefined|NaN|\{|表示できません|cntPw|laneCut|lockTg|coBy|onSlide/.test(t))bad.push([id,t.slice(0,80)])});ok('説明文が全部出る',!bad.length,bad)}
 ok('プレイ不可は赤い斜線',/class="co np"/.test(withP(()=>cdBig(mk('discharge',1))))&&!/co np/.test(withP(()=>cdBig(mk('poke',1)))));
 // 新しいカードだけのデッキで、自動で最後まで戦う: 止まらない・カードの枚数が合う
 {let bad=[];for(let g=0;g<24;g++){expStart();CRS.ex.t='b';CRS.deck=all.flatMap(id=>[{id,o:own[0].includes(id)?0:1},{id:id+'P',o:own[0].includes(id)?0:1}]).concat(Array.from({length:6},()=>({id:'poke',o:0})));FIGHT.t={n:'t',es:g%3?['B','B']:['B']};init('t');PLAYING=0;const n0=ownN();let t=0;
   for(;t<60&&!G.over;t++){for(let k=0;k<14&&!G.over;k++){const L=[0,1,2,3,4].filter(j=>Z.lane[j][0]&&canUse(Z.lane[j][0])&&cost('take',Z.lane[j][0])<=G.en);if(!L.length)break;await act('t',L[(g+k+t)%L.length],'u')}if(!G.over)await act('e');const L=[...Z.deck,...Z.hand,...Z.disc,...Z.lane.flat(),...Z.up.flat(),...Z.gone];if(L.length!=n0||new Set(L.map(c=>c.uid)).size!=n0)bad.push([g,t,n0,L.length])}
   if(!G.over)bad.push([g,'終わらない',G.es.map(e=>e.hp),P.hp])}ok('自動で24戦: 止まらない・増えない',!bad.length,bad.slice(0,4))}
 return out}],
['追加のカード16種(12-26)',async()=>{const out=[];const ok=(n,c,x)=>out.push((c?'OK  ':'NG  ')+n+(x!==undefined&&!c?' → '+JSON.stringify(x):''));
 if(typeof T=='undefined'||!T.devil)return ['OK  この版には無い'];   // 横画面版だけの確認
 FX.speed=Object.keys(FX.sc).find(k=>!FX.sc[k])||FX.speed;
 const vl=x=>typeof x=='number'?x:val(x);
 const act=(...a)=>new Promise(r=>{A(...a);let n=0;const t=setInterval(()=>{if(TP)tpEnd(TP.mode=='enemy'?alive()[0]:TP.pk?TP.cards.map((c,i)=>i).slice(0,TP.n):0);if(!busy){clearInterval(t);r()}else if(++n>500){clearInterval(t);out.push('NG  止まった: '+a);r()}},2)});   // 選択が出たら、最初の候補で答える
 const bt=(...es)=>{expStart();CRS.ex.t='b';FIGHT.t={n:'t',es};init('t');G.en=20;G.es.forEach(e=>{e.hp=e.maxHp=5000;e.bl=0});Z.lane.forEach((L,j)=>L.forEach((c,i)=>{L[i]=Object.assign(mk('dfS',0),{z:'lane',col:j})}))};
 const put=(j,id,o=0,k=0)=>{const c=Object.assign(mk(id,o),{z:'lane',col:j});Z.lane[j][k]=c;return c},atk=o=>statv(o,'atk'),dm=async(j,e=G.es[0])=>{const h=e.hp;PRE=e;await act('t',j,'u');return h-e.hp};
 const own={0:['gyaku','yake'],1:['yobi','devil','outr','ohiki'],2:['mizukiri','kasa','teppo','sink','mashi'],3:['serifu','bflip','tama','midare','yoi']},all=Object.values(own).flat(),ow=id=>+Object.keys(own).find(o=>own[o].includes(id.replace(/P$/,'')))||0;
 const pt=(j,id,k=0)=>put(j,id,ow(id),k),hs=()=>G.es.map(e=>e.hp),ds=q=>G.es.map((e,i)=>q[i]-e.hp),A1=(o,p,k='atk')=>pow(V(statv(o,k)),V(p),1),near=(a,b)=>Math.abs(a-b)<=1,st=(id,j=0)=>{const c=pt(j,id);staSync(c);return c};
 ok('出るキャラ',all.every(id=>[0,1,2,3].every(o=>appear(id,o)==(ow(id)==o))));ok('最初のデッキには無い',[0,1,2,3].every(o=>!SPECIES[o].cards.some(c=>all.includes(c[0]))));
 ok('セット枚数',all.every(id=>{const x=rewSets(false).find(q=>q.id==id);return x&&val(x.n)==({mashi:1,serifu:2,tama:2,yoi:1,yobi:1,yake:2}[id]||3)}));
 ok('コモン・ラベルなし・強化版あり',all.every(id=>T[id].lab.join()=='コモン'&&T[id+'P']&&!appear(id+'P',ow(id))));
 ok('コスト(強化版も同じ)',all.map(id=>vl(T[id].co)).join()=='2,1,0,2,1,1,1,1,3,2,2,1,1,4,2,0'&&all.every(id=>vl(T[id+'P'].co)==vl(T[id].co)),all.map(id=>[id,vl(T[id].co),vl(T[id+'P'].co)]));
 ok('分類',all.map(id=>T[id].cat[0]).join('')=='オデアオデオオデオオアアデオオア',all.map(id=>id+T[id].cat[0]));
 ok('技威力',all.map(id=>[T[id].pw[0],T[id+'P'].pw[0]].map(x=>x==null?'-':vl(x)).join('/')).join()=='150/225,90/135,-/-,160/240,80/120,70/105,50/50,100/150,200/300,350/525,-/-,-/-,130/195,480/720,70/105,-/-',all.map(id=>[id,T[id].pw[0]&&vl(T[id].pw[0]),T[id+'P'].pw[0]&&vl(T[id+'P'].pw[0])]));
 // 水切り
 bt('B','B');{pt(0,'mizukiri');let q=hs();await act('t',0,'u');ok('水切り: 3回',ds(q).reduce((a,b)=>a+b)==3*A1(2,50),ds(q));pt(0,'mizukiriP');q=hs();await act('t',0,'u');ok('水切り＋: 5回',ds(q).reduce((a,b)=>a+b)==5*A1(2,50),ds(q));put(0,'focus',0);const ad=typeof xdN=='undefined'?20:xdN(Z.lane[0][0]);await act('t',0,'u');pt(0,'mizukiri');q=hs();await act('t',0,'u');ok('水切り: 追加ダメージが3回とも乗る',ds(q).reduce((a,b)=>a+b)==3*(A1(2,50)+ad),ds(q))}
 // 置き傘
 bt('B');{let c=pt(0,'kasa');await act('t',0,'u');ok('置き傘: 使うと100',P.bl==A1(2,100,'def'),P.bl);bt('B');c=pt(0,'kasa');let bl=0;const f=q=>{if(q.o===P&&!bl)bl=q.n};on('gotBlock',f);await act('e');ok('置き傘: スライドで50',c.z=='disc'&&bl==A1(2,50,'def'),bl);bl=0;const d=pt(1,'kasa');toDisc(d);emit('effDisc',d);await bomb(d);ok('置き傘: 効果で捨てた時は出ない',!bl);H.gotBlock.pop()}
 // 鉄砲水
 bt('B','B');{let c=pt(0,'teppo');const d=await dm(0,G.es[1]);ok('鉄砲水: 場から200・単体',d==A1(2,200)&&G.es[0].hp==5000,d);c=pt(0,'teppo');await act('t',0,'h');let q=hs();PRE=G.es[0];await act('h',Z.hand.indexOf(c));ok('鉄砲水: 入れたターンは200',ds(q)[0]==A1(2,200),ds(q));
  c=pt(0,'teppo');await act('t',0,'h');await act('e');staSync(c);ok('鉄砲水: またぐと面の数字も450',val(c.pw[0])==450);q=hs();PRE=G.es[0];await act('h',Z.hand.indexOf(c));ok('鉄砲水: またぐと450',ds(q)[0]==A1(2,450)&&c.z=='disc',ds(q));staSync(c);ok('鉄砲水: 使ったら戻る',val(c.pw[0])==200);ok('鉄砲水＋は300と675',T.teppoP.ops[1][2]+T.teppoP.ops[1][3]==675)}
 // 沈没
 bt('B');{pt(1,'sink');const d=await dm(1);ok('沈没: 350・今のターンはふさがらない',d==A1(2,350)&&!sealed(1),d);await act('e');ok('沈没: 次のターンだけ、取ったレーンがふさがる',sealed(1)&&[0,2,3,4].every(j=>!sealed(j)),G.seal);await act('e');ok('沈没: その次は使える',!sealed(1));const c=pt(3,'sink');await act('t',3,'h');G.en=9;await act('h',Z.hand.indexOf(c));await act('e');ok('沈没: ストックからは、前にあったレーン',sealed(3)&&!sealed(1),G.seal)}
 // 水増し
 bt('B');{const c=pt(0,'mashi'),n=ownN(),t=put(0,'poke',3,1);await act('t',0,'u');const cp=Z.disc.filter(x=>x.id=='poke'&&x.o==3);ok('水増し: 選んだカードを2枚・使い捨て',cp.length==2&&cp.every(x=>x.uid!=t.uid)&&t.z=='lane'&&c.z=='gone'&&ownN()==n+1,[cp.length,c.z,n,ownN()]);pt(0,'mashiP');put(0,'rend',0,1);await act('t',0,'u');ok('水増し＋: 3枚',Z.disc.filter(x=>x.id=='rend').length==3);ok('水増し: デッキは増えない',!CRS.deck.some(x=>x.id=='rend'))}
 // 捨て台詞
 bt('B','B');{pt(0,'serifu');PRE=G.es[1];await act('t',0,'u');ok('捨て台詞: 選んだ敵だけにLv2を2ターン',!lvTop(G.es[0],'down')&&lvTop(G.es[1],'down')==2&&G.es[1].st.lv.down[0].t==2);bt('B','B');const c=pt(1,'serifu');put(0,'flip',2);for(let j=2;j<5;j++)Z.lane[j].length=0;Z.lane[0][1]=Object.assign(mk('serifu',3),{z:'lane',col:0});await act('t',0,'u');ok('捨て台詞: 効果で捨てると全体に1ターン',G.es.every(e=>lvTop(e,'down')==2&&e.st.lv.down[0].t==1),G.es.map(e=>e.st.lv));bt('B','B');pt(1,'serifu');await act('e');ok('捨て台詞: スライドでは出ない',G.es.every(e=>!lvTop(e,'down')))}
 // 後方宙返り
 bt('B');{const c=pt(2,'bflip'),a=Z.lane[2][1],b=Z.lane[2][2],n=ownN();await act('t',2,'u');ok('後方宙返り: 130で、同じレーンの3段目へ',P.bl==A1(3,130,'def')&&c.z=='lane'&&Z.lane[2].length==3&&Z.lane[2][2]==c&&Z.lane[2][0]==a&&Z.lane[2][1]==b&&ownN()==n&&!c._u,[P.bl,c.z,Z.lane[2].map(x=>x.id)]);
  const d=pt(4,'bflip');await act('t',4,'h');const m=ownN();await act('h',Z.hand.indexOf(d));ok('後方宙返り: ストックからも元のレーンへ',d.z=='lane'&&Z.lane[4][2]==d&&!Z.hand.includes(d)&&!Z.disc.includes(d)&&ownN()==m&&Z.lane[4].length==3,[d.z,Z.lane[4].map(x=>x.id)]);const e=pt(0,'bflip');e.en.push('exhaust');await act('t',0,'u');ok('後方宙返り: 使い捨てが付いたら戻らない',e.z=='gone')
  ;const g=pt(1,'bflip');g.en.push('bomb');toDisc(g);refill(1);await bomb(g);ok('後方宙返り: 誘爆では捨て札へ',g.z=='disc'&&Z.lane[1].length==3)}
 // 玉突き
 bt('B','B','B');{const a=A1(3,480);G.es[0].hp=10;G.es[1].hp=G.es[2].hp=300;pt(0,'tama');PRE=G.es[0];await act('t',0,'u');ok('玉突き: 余りが別の1体に当たる',G.es[0].dead&&G.es[1].hp+G.es[2].hp==600-(a-10)&&(G.es[1].hp==300||G.es[2].hp==300),[a,hs()]);bt('B','B','B');G.es.forEach(e=>e.hp=20);pt(0,'tama');PRE=G.es[0];await act('t',0,'u');ok('玉突き: 続けて倒すと次へ',a>60?G.over=='勝利!':true,[a,hs()]);bt('B','B');pt(0,'tama');const q=hs();PRE=G.es[0];await act('t',0,'u');ok('玉突き: 倒さなければ1体だけ',ds(q)[0]==a&&!ds(q)[1])}
 // 乱れ撃ち
 bt('B','B');{pt(0,'midare');put(1,'poke');put(2,'poke');put(0,'dfS',0,1);const q=hs();await act('t',0,'u');ok('乱れ撃ち: 1段目のオフェンス2枚で2回',ds(q).reduce((a,b)=>a+b)==2*A1(3,70),ds(q));bt('B');const c=pt(0,'midare'),e=G.en;await act('t',0,'u');ok('乱れ撃ち: オフェンスが無ければ使わない',c.z=='lane'&&G.en==e)}
 // 宵越し・予備電源
 bt('B');{const c=pt(0,'yoi');await act('t',0,'u');ok('宵越し: 使い捨て',c.z=='gone');{const a0=A;let n=0;endTap();n=document.getElementById('ovEnd')?1:0;ok('宵越し: 残りスタミナの確認は出ない',!n);while(busy)await new Promise(r=>setTimeout(r,3));bt('B');pt(0,'yoi');await act('t',0,'u')}G.en=9;await act('e');ok('宵越し: 余り9が全部足される',G.en==val(CFG.en)+9,G.en);await act('e');ok('宵越し: 1回だけ',G.en==val(CFG.en));const d=pt(0,'yoiP');await act('t',0,'u');ok('宵越し＋: 使い捨てなし',d.z=='disc')
  ;bt('B');const y=pt(0,'yobi');const e=G.en;await act('t',0,'u');await act('t',0,'h');ok('予備電源: 使えない・ストックもできない',y.z=='lane'&&G.en==e);await act('e');ok('予備電源: スライドで+1',G.en==val(CFG.en)+1&&y.z=='disc',G.en);pt(0,'yobi');pt(1,'yobiP');await act('e');ok('予備電源＋は+2・足し算',G.en==val(CFG.en)+3,G.en)}
 // デビルバイト
 bt('B','B');{pt(0,'devil');let q=hs();PRE=G.es[0];await act('t',0,'u');ok('デビルバイト: 最初は160',ds(q)[0]==A1(1,160),ds(q));put(0,'rain',2);await act('t',0,'u');pt(0,'devil');const c=st('devil');ok('デビルバイト: 今の相手が説明に出る',withP(()=>fx(c)).includes('今は'+G.es[0].n));
  q=hs();PRE=G.es[0];await act('t',0,'u');ok('デビルバイト: 間に別のカードを使っても、同じ敵に320',ds(q)[0]==A1(1,320),ds(q));pt(0,'devil');q=hs();PRE=G.es[1];await act('t',0,'u');ok('デビルバイト: 別の敵には160',ds(q)[1]==A1(1,160));pt(0,'devil');q=hs();PRE=G.es[0];await act('t',0,'u');ok('デビルバイト: 相手が変わると戻る',ds(q)[0]==A1(1,160));await act('e');G.en=9;G.es.forEach(e=>e.bl=0);P.st={};pt(0,'devilP');q=hs();PRE=G.es[0];await act('t',0,'u');ok('デビルバイト＋: ターンをまたいでも480',ds(q)[0]==A1(1,480),ds(q))}
 // アウトレンジ
 bt('B');{let c=st('outr');ok('アウトレンジ: 0枚で80',amt(c,true)==A1(1,80,'def'));put(1,'poke');put(2,'poke');await act('t',1,'u');await act('t',2,'u');P.bl=0;await act('t',0,'u');ok('アウトレンジ: 2枚で116',P.bl==A1(1,116,'def'),P.bl);await act('e');ok('アウトレンジ: 次のターンは戻る',val(st('outr').pw[0])==80)}
 // 尾を引く
 bt('B','B');{pt(0,'ohiki');let q=hs();PRE=G.es[1];await act('t',0,'u');ok('尾を引く: 70',ds(q)[1]==A1(1,70));q=hs();await act('e');ok('尾を引く: 次のターンの開始時に、同じ敵へ70',ds(q)[1]==A1(1,70)&&!ds(q)[0],ds(q));q=hs();await act('e');ok('尾を引く: 1回だけ',!ds(q)[1]);pt(0,'ohiki');PRE=G.es[1];await act('t',0,'u');G.es[0].hp=0;G.es[0].dead=1;G.es[1].hp=1;G.es[1].bl=0;await act('e');ok('尾を引く: それで倒せば勝ち',G.over=='勝利!',[G.over,hs()])}
 // 逆上
 bt('B');{const M=maxHp();ok('逆上: 最初は150',val(st('gyaku').pw[0])==150);put(1,'sutemi',0);await act('t',1,'u');ok('逆上: 自分のカードで失った3%',val(st('gyaku').pw[0])==210,val(st('gyaku').pw[0]));P.hp=M;P.bl=0;const h=P.hp;await act('e');const l=h-P.hp,p1=Math.floor(l*100/M);ok('逆上: 直前の敵ターンの分だけになる',l>0&&G.lost==l&&val(st('gyaku').pw[0])==150+20*p1,[l,G.lost]);put(1,'sutemi',0);await act('t',1,'u');const p2=Math.floor((l+rd(M*.03))*100/M),c=st('gyaku'),a=amt(c,false),d=await dm(0);ok('逆上: 敵ターン+今のターン、面と同じダメージ',d==a&&d==A1(0,150+20*p2),[d,a,p2]);P.bl=9999;const h2=P.hp;await act('e');ok('逆上: バリアで防いだ分は数えない',P.hp==h2&&val(st('gyaku').pw[0])==150)}
 // 焼け石
 bt('B');{const c=st('yake');ok('焼け石: 90',amt(c,true)==A1(0,90,'def'));await act('e');await act('e');staSync(c);ok('焼け石: 2回残ると230',Z.lane[0][0]==c&&val(c.pw[0])==230,[c.z,val(c.pw[0])]);P.bl=0;await act('t',0,'u');ok('焼け石: その量のバリア',P.bl==A1(0,230,'def'),P.bl);staSync(c);ok('焼け石: 使うと戻る',val(c.pw[0])==90);const d=pt(1,'yake',1);await act('e');ok('焼け石: 2段目にいた分は数えない',!d.stay,d.stay)}
 // 説明文
 {const bad=[];all.flatMap(id=>[id,id+'P']).forEach(id=>{const c=mk(id,ow(id));[withP(()=>fx(c)+cdHtml(c,true)+cdBig(c)),cdL(c)].forEach(h=>{const t=h.replace(/<[^>]*>/g,'');if(/undefined|NaN|\{|表示できません|\(pw|\([a-zA-Z]+,|pwBy|onSlide|onDisc/.test(t))bad.push([id,t.slice(0,200)])})});ok('説明文が全部出る',!bad.length,bad.slice(0,3))}
 // 新しいカードだけのデッキで、自動で最後まで
 {let bad=[];for(let g=0;g<24;g++){expStart();CRS.ex.t='b';CRS.deck=all.flatMap(id=>[{id,o:ow(id)},{id:id+'P',o:ow(id)}]).concat([{id:'flip',o:2},{id:'flock',o:3},{id:'poke',o:0},{id:'poke',o:0}]);FIGHT.t={n:'t',es:g%3?['B','B']:['B']};init('t');const ids=()=>[...Z.deck,...Z.hand,...Z.disc,...Z.lane.flat(),...Z.up.flat(),...Z.gone],u0=ids().map(c=>c.uid);let t=0;
   for(;t<60&&!G.over;t++){for(let k=0;k<16&&!G.over;k++){if(Z.hand.length&&(g+k)%3==0){await act('h',0);continue}const L=[0,1,2,3,4].filter(j=>!sealed(j)&&Z.lane[j][0]&&canUse(Z.lane[j][0])&&cost('take',Z.lane[j][0])<=G.en);if(!L.length)break;await act('t',L[(g+k+t)%L.length],k%5==4&&Z.hand.length<val(CFG.hand)?'h':'u')}if(!G.over)await act('e');const L=ids().map(c=>c.uid),S=new Set(L);if(S.size!=L.length||u0.some(u=>!S.has(u))||Z.lane.some(l=>l.length>val(CFG.rows)))bad.push([g,t,L.length,S.size])}
   if(!G.over)bad.push([g,'終わらない',hs(),P.hp])}ok('自動で24戦: 止まらない・カードが消えない・重ならない',!bad.length,bad.slice(0,4))}
 return out}],
['調整メモの新カードと仕組み(12-26)',async()=>{const out=[];const ok=(n,c,x)=>out.push((c?'OK  ':'NG  ')+n+(x!==undefined&&!c?' → '+JSON.stringify(x):''));
 if(typeof T=='undefined'||!T.obsid)return ['OK  この版には無い'];
 FX.speed=Object.keys(FX.sc).find(k=>!FX.sc[k])||FX.speed;const vl=x=>typeof x=='number'?x:val(x);
 const act=(...a)=>new Promise(r=>{A(...a);let n=0;const t=setInterval(()=>{if(TP)tpEnd(TP.mode=='enemy'?alive()[0]:TP.pk?TP.cards.map((c,i)=>i).slice(0,TP.n):0);const q=document.querySelector('#ch .chO button');if(q)q.click();if(!busy){clearInterval(t);r()}else if(++n>500){clearInterval(t);out.push('NG  止まった: '+a);r()}},2)});
 const bt=(...es)=>{CRS.ex.t='b';FIGHT.t={n:'t',es};init('t');G.en=20;G.es.forEach(e=>{e.hp=e.maxHp=5000;e.bl=0});Z.lane.forEach((L,j)=>L.forEach((c,i)=>{L[i]=Object.assign(mk('dfS',0),{z:'lane',col:j})}))},nb=(...es)=>{expStart();bt(...es)};
 const own={0:['mission'],1:['orb','eternal'],2:['hone','obsid'],3:['ransom']},all=Object.values(own).flat(),ow=id=>+Object.keys(own).find(o=>own[o].includes(id.replace(/P$/,'')))||0;
 const pt=(j,id,k=0,o=ow(id))=>{const c=Object.assign(mk(id,o),{z:'lane',col:j});Z.lane[j][k]=c;return c},A1=(o,p,k='atk')=>pow(V(statv(o,k)),V(p),1),st=id=>{const c=mk(id,ow(id));staSync(c);return c},dm=async(j,e=G.es[0])=>{const h=e.hp;PRE=e;await act('t',j,'u');return h-e.hp};
 expStart();ok('始めの養貨は50',CRS.coin==50);
 ok('出るキャラ',all.every(id=>[0,1,2,3].every(o=>appear(id,o)==(ow(id)==o))));ok('カプセルと援護は報酬に出ない',['capsule','pilis'].every(id=>![0,1,2,3].some(o=>appear(id,o))));
 ok('枚数・レア',['mission','eternal','ransom'].every(id=>val(rewSets(true).find(s=>s.id==id).n)==1&&!rewSets(false).some(s=>s.id==id))&&['orb','obsid','hone'].map(id=>val(rewSets(false).find(s=>s.id==id).n)).join()=='2,2,1');
 ok('分類',all.map(id=>T[id].cat[0]).join('')=='オデパアオア'&&T.capsule.cat=='アビリティ'&&T.pilis.cat=='オフェンス',all.map(id=>T[id].cat[0]));ok('コスト',all.map(id=>vl(T[id].co)+'/'+vl(T[id+'P'].co)).join()=='1/1,2/2,2/0,1/0,1/0,2/2',all.map(id=>vl(T[id].co)+'/'+vl(T[id+'P'].co)));
 // 使命の刃
 nb('B','B');recv(G.es[0],9e4);ok('使命の刃: 持っていない時に倒した分は数えない',!CRS.kl);CRS.deck.push(mk('mission',0));ok('唯一: 持っていると報酬に出ない',!rewSets(true).some(s=>s.id=='mission'));bt('B','B','B');recv(G.es[0],9e4);OPS.die({e:G.es[1]});ok('使命の刃: 倒し方は何でもよい',CRS.kl==2,CRS.kl);pt(0,'mission');const m0=await dm(0,G.es[2]);ok('使命の刃: 10+10×2',m0==A1(0,30),m0);
 bt('B');ok('使命の刃: 次の戦闘でも残る',val(st('mission').pw[0])==30&&val(st('missionP').pw[0])==50);{const t=(G=null,mapUI(),saveText());CRS.kl=0;loadText(t);ok('使命の刃: セーブしても残る',CRS.kl==2)}applyOpt({t:'up',id:'mission',k:1});ok('唯一: 強化しても、もう出ない',CRS.deck.some(c=>c.id=='missionP')&&!rewSets(true).some(s=>s.id=='mission'));expStart();ok('使命の刃: 次の遠征では0から',!CRS.kl);
 nb('B');Z.lane.forEach(L=>L.length=1);pt(0,'mashi',0,2);pt(1,'mission');{A('t',0,'u');await new Promise(r=>setTimeout(r,20));ok('唯一: 水増しで選べない',!!TP&&!TP.cards.some(c=>c.id=='mission'));if(TP)tpEnd(null);while(busy)await new Promise(r=>setTimeout(r,3))}
 // 先鋭化
 nb('B');{const h=pt(0,'hone'),c=pt(0,'poke',1),u=c.uid,n=ownN();c.en.push('keepT');for(let j=1;j<5;j++)pt(j,'junk');await act('t',0,'u');ok('先鋭化: 1段目の1枚が強化版になる・使い捨て',c.id=='pokeP'&&c.uid==u&&Z.lane[0][0]==c&&val(c.pw[0])==130&&c.en.includes('keepT')&&h.z=='gone'&&ownN()==n-1,[c.id,h.z]);ok('先鋭化: デッキは変わらない',!CRS.deck.some(x=>x.id=='pokeP'));const g=pt(1,'hone'),e=G.en;Z.lane[1][1]=Object.assign(mk('junk',null),{z:'lane',col:1});await act('t',1,'u');ok('先鋭化: 強化できるカードが無ければ使わない',g.z=='lane'&&G.en==e,[g.z,G.en,e])}
 // 球状ガード
 nb('B');pt(0,'orb');await act('t',0,'u');ok('球状ガード: 200と被ダメージ減少Lv2を2ターン',P.bl==A1(1,200,'def')&&lvTop(P,'dred')==2&&P.st.lv.dred[0].t==2,[P.bl,P.st.lv]);nb('B');pt(0,'orbP');await act('t',0,'u');ok('球状ガード＋: 250・Lv3',P.bl==A1(1,250,'def')&&lvTop(P,'dred')==3);
 // ランサムウェア
 {const seen=new Set();let bad=0;for(let i=0;i<40;i++){nb('B','B');const p=i%2;pt(0,p?'ransomP':'ransom');await act('t',0,'u');const L=G.es.map(e=>JSON.stringify(e.st.lv)),k=Object.keys(G.es[0].st.lv||{});k.forEach(x=>seen.add(x));if(L[0]!=L[1]||k.length!=2+p||k.some(x=>G.es[0].st.lv[x][0].L!=3+p||G.es[0].st.lv[x][0].t!=3)||P.bl!=A1(3,150,'def'))bad++}ok('ランサムウェア: 違う2種(＋は3種)を敵全体に・全6種が出る',!bad&&seen.size==6,[bad,[...seen]])}
 // 永遠なるもの
 nb('B');lvAdd(P,'up',1,1);pt(0,'eternal');await act('t',0,'u');OPS.lv({c:{}},'dred',2,2);OPS.lv({c:{},en:1,e:G.es[0]},'down',1,1,'パーティ');OPS.lv({c:{},en:1,e:G.es[0]},'fatigue',1,1,'パーティ');for(let i=0;i<4;i++){P.hp=maxHp();await act('e')}ok('永遠なるもの: 前に付いた分も後の分もずっと続く(悪いものも)・疲労は切れる',lvTop(P,'dred')==2&&lvTop(P,'down')==1&&!lvTop(P,'fatigue')&&lvTop(P,'up')==1,P.st.lv);lvAdd(G.es[0],'down',1,1);await act('e');ok('永遠なるもの: 敵には効かない',!lvTop(G.es[0],'down'));
 // 黒曜爪
 nb('B');{const r=[];for(let i=0;i<3;i++){pt(0,i==1?'obsidP':'obsid');r.push(await dm(0))}ok('黒曜爪: 使うたび、全部の威力+20',r.join()==[50,70,90].map(p=>A1(2,p)).join(),r);const c=pt(1,'obsid');staSync(c);ok('黒曜爪: ほかの黒曜爪にも効く',val(c.pw[0])==110);bt('B');ok('黒曜爪: 次の戦闘では戻る',val(st('obsid').pw[0])==50)}
 // カプセル
 {expStart();exEnter(0);CRS.ex.t='ev';CRS.ev={id:'capsule'};evUI();const n=CRS.deck.length;evGo(0);ok('カプセル: 1枚もらえる',CRS.deck.length==n+1&&CRS.deck[n].id=='capsule'&&/謎のカプセル/.test(document.getElementById('app').textContent));CRS.ev=null;ok('カプセルは強化できない',!T.capsule.up&&!upIds().includes('capsule'));
  CRS.ex.t='rest';restUI();const b=()=>[...document.querySelectorAll('#app .bn')];ok('休憩所: 開ける項目が増える',b().length==3&&/謎のカプセルを開ける/.test(b()[2].textContent),b().map(x=>x.textContent));const h=CRS.hp=100;b()[2].click();const g=CRS.deck[CRS.deck.length-1];ok('開けると援護に変わり、休憩は終わる',CRS.deck.length==n+1&&g.id=='pilis'&&(T.pilis.noOwn?g.o===null:PARTY.includes(g.o))&&!CRS.deck.some(c=>c.id=='capsule')&&CRS.hp==h&&CRS.ex.scr=='map'&&!!$i('ovGot'),[g.id,CRS.ex.scr]);$i('ovGot').querySelector('button').click();restUI();ok('持っていなければ2つだけ',b().length==2);
  bt('B');pt(0,'pilis',0,1);const e=G.en,d=await dm(0);ok('ピリゼラの援護: 230(本体は固定30)とスタミナ1',d==(T.pilis.noOwn?30:A1(1,230))&&G.en==e+1,[d,G.en]);pt(0,'capsule',0,0);await act('t',0,'u');ok('カプセルは使っても何も起きない',G.en==e+1-1)}
 {expStart();CRS.ex.t='ev';CRS.ev={id:'grind'};evUI();[...document.querySelectorAll('#app button')].find(x=>/何もせず去る/.test(x.textContent)).click();ok('研ぎ場: 何もせず去れる',CRS.ex.scr=='map')}
 // ビリビリ
 nb('B');{G.es[0].act={n:'x',ops:[]};G.es[0].acts=[G.es[0].act];const h=P.hp;const c=pt(0,'biri');await act('e');ok('ビリビリ: スライドで15受けて消える',h-P.hp==15&&c.z=='gone',[h-P.hp,c.z]);G.en=9;const h2=P.hp,d=pt(0,'biri');await act('t',0,'u');ok('ビリビリ: 使えば受けない',P.hp==h2&&d.z=='gone');pt(0,'biri');P.bl=10;await act('e');ok('ビリビリ: バリアで防げる',h2-P.hp==5,h2-P.hp);
  OPS.add({en:1},'biri',2,20);const q=Z.disc.filter(x=>x.id=='biri');ok('ビリビリ: クラゲランタンは20',q.length==2&&ENEMY.jelly.acts[0].ops[0].join()=='add,biri,2,20'&&withP(()=>fx(q[0])).includes('20ダメージを受ける'),withP(()=>fx(q[0])));P.hp=5;P.bl=0;pt(0,'biri');await act('e');ok('ビリビリ: それで倒れたら負け',/敗北/.test(G.over),G.over)}
 // 12-27 の調整
 ok('12-27の数値',T.sutemi.n=='全身硬化'&&vl(T.sutemiP.ops[0][1])==vl(T.sutemi.ops[0][1])&&T.moonP.ops[0][1]==T.moon.ops[0][1]&&T.moonP.ops[1][1]==3&&vl(T.crash.pw[0])==200&&vl(T.crashP.pw[0])==300&&T.outr.ops[0][3]==18&&T.outrP.ops[0][3]==27&&['cult','KR','MN'].map(i=>val(ENEMY[i].pt)).join()=='7,7,8');
 ok('星座の鉤: 面と詳細に、非アタック性とバリア・障壁の無視',withP(()=>{const c=mk('hook',3),f=h=>h.replace(/<[^>]*>/g,'');return /非アタック性で、バリア・障壁を無視する/.test(f(fx(c)))&&/バリアと障壁を無視/.test(f(cdHtml(c,true)))}));nb('B');{G.es[0].bl=50;OPS.wall({en:1,e:G.es[0]},12,9,'敵');pt(0,'hook',0,3);const d=await dm(0);ok('星座の鉤: 実際に障壁も無視する',d==A1(3,120)&&G.es[0].bl==50,d)}
 for(const [id,q] of [['メイ',['addBtm','meimetsu',10,15]],['駄物',['addDeck','junk',6]]]){nb('EV');Z.disc.push(...Z.deck.splice(0));Z.disc.forEach(c=>c.z='disc');Z.lane.forEach((L,j)=>{while(L.length>(j%2?1:2)){const c=L.pop();c.z='disc';Z.disc.push(c)}});const f0=Z.lane.flat().length,n=ownN();G.pend=1;G.es[0].act={n:'x',ops:[q]};G.es[0].acts=[G.es[0].act];await run(G.es[0].act.ops,{c:G.es[0].act,e:G.es[0],en:1});ok('空きがある時に山札へ加わると、すぐ埋まる: '+id,Z.lane.flat().length==Math.min(15,f0+q[2])&&ownN()==n+q[2]&&(Z.lane.some(L=>L.length<3)||!G.pend),[f0,Z.lane.map(L=>L.length),G.pend])}
 {const r=[];nb('B');G.pts=5;for(let t=3;t<14;t++){G.turn=t;r.push(rd(rwRate()*100))}ok('報酬率: 8%ずつ、30%まで',r.join()=='100,92,84,76,68,60,52,44,36,30,30',r);for(const [t,n] of [[9,3],[10,2]]){nb('B');G.turn=t;G.es[0].dead=1;G.over='勝利!';courseEnd();render();ok('報酬率'+rd(G.rt*100)+'%: '+n+'択・赤いのは2択だけ',G.rew.length==n&&!!document.querySelector('.rwS .lowR')==(n==2),[G.rew.length,G.rt])}ok('報酬率: ちょうど50%でも2択',rwTwo(.5)&&!rwTwo(.51))}
 // 駄物・脆化・回れ右＋・鍋
 ok('ねばねば・ほこりは無い・駄物',!T.sticky&&!T.dust&&T.junk.n=='駄物'&&!JSON.stringify([T,ENEMY,EVT,CTX,ETR]).match(/デブリ|ねばねば|"dust"|"sticky"/));{expStart();mapUI();const o=JSON.parse(saveText());o.crs.deck.push({...o.crs.deck[0],id:'sticky',n:'ねばねば',o:null},{...o.crs.deck[0],id:'dust',n:'ほこり',o:null});ok('前のセーブのねばねば・ほこりは駄物になる',loadText(JSON.stringify(o))&&CRS.deck.slice(-2).every(c=>c.id=='junk'&&c.n=='駄物'))}
 nb('boss');{G.es[0].bl=0;turnBl(G.es[0]);const a=G.es[0].bl;lvAdd(G.es[0],'bdown',5,9);await act('e');ok('ノースリーバー: 毎ターンのバリアに脆化が効く',a==22&&G.es[0].bl==11,[a,G.es[0].bl])}
 nb('B');{Z.disc.push(Object.assign(mk('mission',0),{z:'disc'}),Object.assign(mk('junk',null),{z:'disc'}));const f=id=>Z.disc.filter(c=>condOK(c,T[id].ops[0][1])).map(c=>c.id).join();ok('回れ右＋: レアも選べる・駄物は選べない',f('uturn')==''&&f('uturnP')=='mission'&&vl(T.uturnP.co)==0,[f('uturn'),f('uturnP')]);Z.lane.forEach(L=>{while(L.length>1)L.pop()});const n=ownN(),d=Z.disc.find(c=>c.id=='mission'),e=(pt(0,'uturnP',0,1),G.en);d.p=1;await act('t',0,'u');ok('回れ右＋: 選んだレアが捨て札から出て、枚数は同じ',d.z!='disc'&&!Z.disc.includes(d)&&ownN()==n&&G.en==e,[d.z,n,ownN()])}
 expStart();nrGet('nabe','t');bt('B');ok('極辛ヴェヂィン鍋: HP2%を失い、毎ターンスタミナ+1',maxHp()-P.hp==rd(maxHp()*.02),maxHp()-P.hp);await act('e');ok('極辛ヴェヂィン鍋: 次のターンも+1',G.en==val(CFG.en)+1,G.en);CRS.hp=3;bt('B');ok('極辛ヴェヂィン鍋: 倒れない',P.hp==1&&!G.over,P.hp);
 ok('数値: 翼630・イースト菌10・サイボート',vl(T.wing.pw[0])==630&&val(FR.k.hp.p)==10&&ENEMY.slime.hp==140&&vl(ENEMY.slime.atk)==490&&ENEMY.B.atk==360);
 {const bad=[];[...all.flatMap(id=>[id,id+'P']),'capsule','pilis','pilisP','biri','junk','focus','focusP','uturnP'].forEach(id=>{const c=mk(id,ow(id));[withP(()=>fx(c)+cdHtml(c,true)+cdBig(c)),cdL(c)].forEach(h=>{const t=h.replace(/<[^>]*>/g,'');if(/undefined|NaN|\{|表示できません|\([a-zA-Z]+,|pwBy|onSlide|uniq|lvRnd|selfDmg/.test(t))bad.push([id,t.slice(0,200)])})});ok('説明文が全部出る',!bad.length,bad.slice(0,3))}
 {let bad=[];for(let g=0;g<20;g++){expStart();CRS.ex.t='b';CRS.deck=all.flatMap(id=>[{id,o:ow(id)},{id:id+'P',o:ow(id)}]).concat([{id:'capsule',o:0},{id:'pilis',o:1},{id:'biri',o:null},{id:'focus',o:0},{id:'uturnP',o:1},{id:'mashi',o:2},...Array.from({length:6},()=>({id:'poke',o:0}))]);FIGHT.t={n:'t',es:g%3?['B','B']:['jelly']};init('t');const ids=()=>[...Z.deck,...Z.hand,...Z.disc,...Z.lane.flat(),...Z.up.flat(),...Z.gone],u0=ids().map(c=>c.uid);let t=0;
   for(;t<60&&!G.over;t++){for(let k=0;k<16&&!G.over;k++){if(shufOK()&&k%4==3){await act('x');continue}const L=[0,1,2,3,4].filter(j=>Z.lane[j][0]&&canUse(Z.lane[j][0])&&cost('take',Z.lane[j][0])<=G.en);if(!L.length)break;await act('t',L[(g+k+t)%L.length],'u')}if(!G.over)await act('e');const L=ids().map(c=>c.uid),S=new Set(L);if(S.size!=L.length||u0.some(u=>!S.has(u)))bad.push([g,t,L.length,S.size])}
   if(!G.over)bad.push([g,'終わらない',G.es.map(e=>e.hp),P.hp])}ok('自動で20戦: 止まらない・カードが消えない・重ならない',!bad.length,bad.slice(0,4))}
 return out}],
['編成から外す(12-27)',async()=>{const out=[];const ok=(n,c,x)=>out.push((c?'OK  ':'NG  ')+n+(x!==undefined&&!c?' → '+JSON.stringify(x):''));
 if(typeof slotRm=='undefined')return ['OK  この版には無い'];
 FX.speed=Object.keys(FX.sc).find(k=>!FX.sc[k])||FX.speed;const app=()=>$i('app'),rm=()=>[...app().querySelectorAll('.rmB')],J=x=>JSON.stringify(x);
 PARTY=[0,1,2,3];team();ok('枠の下に「外す」が4つ',rm().length==4&&rm().every(b=>!b.disabled&&b.textContent=='外す')&&app().textContent.includes('4/4'));
 rm()[1].click();ok('外すと、ほかの仲間はそのままで空きができる',J(PARTY)=='[0,2,3]'&&J(SEL)==J(PARTY)&&rm().length==3&&app().textContent.includes('3/4')&&app().textContent.includes('空き'),PARTY);
 ok('最大HPは人数ぶん',maxHp()==300,maxHp());charaTap(1);slotTap(3);ok('空いた枠を押すと入る',J(PARTY)=='[0,2,3,1]',PARTY);
 const z=gainInd({id:'buta',n:'テスト',up:{hp:0,atk:0,def:0},tr:[],star:0});charaTap(z);slotTap(0);ok('入れ替えは今まで通り',J(PARTY)==J([z,2,3,1])&&ctot(z)==0,PARTY);
 slotRm(1);slotRm(1);ok('カードを持つ仲間が1体だけの時は、その1体を外せない',J(PARTY)==J([z,1])&&!rm()[0].disabled&&rm()[1].disabled&&app().textContent.includes('カードを持つ仲間が1体は必要'),PARTY);slotRm(1);ok('押しても変わらない',J(PARTY)==J([z,1]),PARTY);
 slotRm(0);ok('最後の1体は外せない',J(PARTY)=='[1]'&&rm().length==1&&rm()[0].disabled&&app().textContent.includes('最後の1体は外せない'),PARTY);
 PARTY=[0,1];team();charaOpen(0);{const b=[...app().querySelectorAll('button')].find(x=>x.textContent=='編成から外す');ok('キャラ詳細にも「編成から外す」',!!b);b.click();ok('押すと編成に戻る',J(PARTY)=='[1]'&&SCR=='team',[PARTY,SCR])}
 CHI=0;teamUI();ok('編成にいないキャラの詳細には出ない',![...app().querySelectorAll('button')].some(x=>x.textContent=='編成から外す'));
 const act=(...a)=>new Promise(r=>{A(...a);let n=0;const t=setInterval(()=>{if(TP)tpEnd(TP.mode=='enemy'?alive()[0]:TP.pk?TP.cards.map((c,i)=>i).slice(0,TP.n):0);const q=document.querySelector('#ch .chO button');if(q)q.click();if(!busy){clearInterval(t);r()}else if(++n>500){clearInterval(t);out.push('NG  止まった: '+a);r()}},2)});
 const bad=[];for(const pt of [[0],[1],[2],[3],[0,2],[1,3],[3,1,0]])try{PARTY=[...pt];expStart();mapUI();for(const [t,es] of [['b',['B']],['sw',['sw']]]){CRS.ex.t=t;FIGHT.t={n:'t',es};init('t');G.es.forEach(e=>{e.hp=Math.min(e.hp,150);e.atk=V(100)});P.hp=maxHp();let k=0;for(;k<40&&!G.over;k++){for(let u=0;u<14&&!G.over;u++){const L=[0,1,2,3,4].filter(j=>Z.lane[j][0]&&canUse(Z.lane[j][0])&&cost('take',Z.lane[j][0])<=G.en);if(!L.length)break;await act('t',L[(u+k)%L.length],'u')}if(!G.over)await act('e');P.hp=maxHp()}
   if(G.over!='勝利!'){bad.push([pt,es,'終わらない',G.over]);continue}render();if(!G.rew||!G.rew.length||G.rew.some(r=>!pt.includes(r.o)))bad.push([pt,'報酬',G.rew&&G.rew.map(r=>r.o)])}
  CRS.ex.t='shop';CRS.coin=300;CRS.shop=null;nextStage();if(!CRS.shop||/undefined|NaN/.test(app().innerHTML))bad.push([pt,'店']);CRS.ex.t='rest';restUI();if(/undefined|NaN/.test(app().innerHTML))bad.push([pt,'休憩所']);home();if(/undefined|NaN/.test(app().innerHTML))bad.push([pt,'ホーム'])}catch(e){bad.push([pt,e.message])}
 ok('1〜3体でも、戦闘・報酬・店・休憩所が動く',!bad.length,bad);
 {PARTY=[2];expStart();CRS.ex.t='b';FIGHT.t={n:'t',es:['B']};init('t');const one=async id=>{Z.lane.forEach(L=>{while(L.length){const c=L.pop();c.z='disc';Z.disc.push(c)}});const c=Object.assign(mk(id,2),{z:'lane',col:2});Z.lane[2][0]=c;G.en=5;P.bl=0;await act('t',2,'u');return [c.z,P.bl,G.en]};
  const a=await one('brace'),b=await one('flip');ok('場に捨てるカードが無い時: 身構えは防御だけ、スルースキルは使わない',a[0]!='lane'&&a[1]>0&&a[2]==4&&b[0]=='lane'&&b[2]==5,[a,b])}
 {PARTY=[0,1,2,3];TUTP={b:3,set:1};PARTY=[0,1,3];team();slotRm(2);home();ok('チュートリアルの途中で外すと、また編成の案内に戻る',tutPh()=='team');PARTY=[0,1,3];home();ok('入れると出撃の案内',tutPh()=='exp');TUTP=null}
 return out}],
['カードの選択',async()=>{const out=[];const ok=(n,c,x)=>out.push((c?'OK  ':'NG  ')+n+(x!==undefined&&!c?' → '+JSON.stringify(x):''));
 FX.speed=Object.keys(FX.sc).find(k=>!FX.sc[k])||FX.speed;const w=()=>new Promise(r=>setTimeout(r,20)),bar=()=>($i('tpBar')||{}).textContent||'',b=t=>[...document.querySelectorAll('#tpSkip button')].find(x=>x.textContent.includes(t)),el=c=>document.querySelector('#app [data-uid="'+c.uid+'"]');
 const set=(l,id)=>{const o=Z.lane[l][0],c=mk(id,3);c.z='lane';c.col=l;Z.lane[l][0]=c;return c};
 init('B');G.en=9;let f=set(0,'flock'),g=set(1,'flock');const p=Z.lane[2][0],q=Z.lane[3][0];render();A('t',0,'u');await w();
 ok('使ったカードは場から消え、選べるカードは全部画面にある',!el(f)&&TP.cards.every(c=>el(c)&&el(c).classList.contains('cand')));
 ok('案内: カード名と目的',bar()=='未の群れ: 捨てるカードを2枚選ぶ(0/2)',bar());ok('選び終わるまで決定できない',b('決定').disabled);
 tpTap(el(p));ok('印と番号',el(p).classList.contains('picked')&&el(p).dataset.pk=='1');tpTap(el(p));ok('もう一度で解除',!el(p).classList.contains('picked')&&TP.pk.length==0);
 tpTap(el(p));tpTap(el(q));tpTap(el(g));ok('3枚目は選べない',TP.pk.length==2);b('やめる').click();await w();ok('やめる: スタミナもカードも戻る',G.en==9&&f.z=='lane'&&p.z=='lane'&&!busy,[G.en,f.z]);
 SEL2=null;A('t',0,'u');await w();tpTap(el(g));tpTap(el(p));b('決定').click();await w();
 ok('誘爆の案内',bar()=='誘爆！ 未の群れ 2回目: 捨てるカードを2枚選ぶ(0/2)',bar());ok('先に選んだカードに「捨てる予定」',el(p).classList.contains('rsv')&&el(p).dataset.rsv=='捨てる予定');ok('先に選んだカードは誘爆で選べない',!TP.cards.includes(p));
 b('やめる').click();await w();ok('誘爆をやめても、先に選んだ分は捨てられて進む',!TP&&!busy&&g.z=='disc'&&p.z=='disc'&&f.z=='disc'&&G.en==6&&!SEL2,[g.z,p.z,f.z,G.en]);
 init('B');G.en=9;f=set(0,'flock');g=set(1,'flock');const a=Z.lane[2][0],c=Z.lane[3][0],d=Z.lane[4][0];render();A('t',0,'u');await w();tpTap(el(g));tpTap(el(a));b('決定').click();await w();tpTap(el(c));tpTap(el(d));b('決定').click();await w();ok('誘爆で2枚、もとで2枚捨てる',[g,a,c,d].every(x=>x.z!='lane')&&!busy&&!TP&&!$i('tpSkip'),[g.z,a.z,c.z,d.z]);
 return out}],
['画面',async()=>{const out=[];const ok=(n,c,x)=>out.push((c?'OK  ':'NG  ')+n+(x!==undefined&&!c?' → '+JSON.stringify(x):''));
 FX.speed=Object.keys(FX.sc).find(k=>!FX.sc[k])||FX.speed;

 growUnit(0,'home');ok('育成: カードから詳細が開ける',(document.querySelector('#app button.c').click(),cdOn()));cdClose();
 charaUI(0);ok('キャラ詳細: 持ちカード',/持ちカード/.test(document.getElementById('app').innerHTML));
 expStart();CRS.ex.t='b';FIGHT.t={n:'t',es:['B']};init('t');G.es.forEach(e=>e.dead=1);G.over='勝利!';courseEnd();render();ok('報酬: 長押し詳細の印',document.querySelectorAll('[data-cdk]').length>0);
 CRS.ex.t='shop';CRS.shop=null;nextStage();ok('ボタマーチャ: 長押し詳細の印',document.querySelectorAll('[data-cdk]').length>0);

 return out}],
['初期デッキとバフの重複(12-27)',async()=>{const out=[];const ok=(n,c,x)=>out.push((c?'OK  ':'NG  ')+n+(x!==undefined&&!c?' → '+JSON.stringify(x):''));if(!NB)return ['OK  (本体だけの確認)'];
 FX.speed=Object.keys(FX.sc).find(k=>!FX.sc[k])||FX.speed;PARTY=[0,1,2,3];const app=()=>document.getElementById('app').textContent;
 {const d={};buildDeck().forEach(c=>d[c.id]=(d[c.id]||0)+1);ok('最初のデッキは4種類24枚',JSON.stringify(d)==JSON.stringify({poke:11,dfS:9,dfL:3,thunderUp:1}),d)}
 const M=[[0,'brace',3],[0,'flameEdge',2],[1,'inspire',2],[2,'rain',2],[3,'bilaster',2],[3,'boomgun',1]];
 ok('外したカードは、NPなしで0〜前の枚数を選べる',M.every(([o,id,n])=>grCnt(o,id)==0&&grRange(o,id).join()=='0,'+n&&grCdN(o)==0));
 {const np=grNp(0);growUnit(0);ok('育成の画面に範囲が出る',/範囲0〜3枚/.test(app()));M.forEach(([o,id,n])=>{for(let i=0;i<n+2;i++)grSet(o,id,1)});ok('上限で止まり、NPは減らない',M.every(([o,id,n])=>grCnt(o,id)==n)&&grNp(0)==np);
  ok('全部足すと36枚(前のデッキ)',buildDeck().length==36,buildDeck().length);const t=saveText();grSet(0,'brace',-1);loadText(t);ok('選んだ枚数はセーブに残る',grCnt(0,'brace')==3);
  M.forEach(([o,id,n])=>{for(let i=0;i<n+2;i++)grSet(o,id,-1)});ok('0枚まで戻せる',buildDeck().length==24);ok('通常攻撃などの範囲は前と同じ',grRange(0,'poke').join()=='3,3'&&grRange(0,'crash').join()=='0,0');
  grOf(0).cl={brace:1,poke:1};ok('強化すると範囲がさらに広がる',grRange(0,'brace').join()=='0,4'&&grRange(0,'poke').join()=='2,4');grOf(0).cl={};grOf(0).cc={}}
 ok('外したカードも報酬に出る(ビラスターは前から報酬に無い)',M.map(([,id])=>id).filter(id=>!PARTY.some(o=>appear(id,o))).join()=='bilaster');
 const bt=(...e)=>{expStart();CRS.ex.t='b';FIGHT.t={n:'t',es:e};init('t');G.es.forEach(x=>{x.act={n:'x',ops:[]}})};bt('B','B');const e=G.es[0];
 P.st={};lvAdd(P,'up',1,3);lvAdd(P,'up',2,1);lvAdd(P,'up',1,2);ok('増強10%+20%+10%=40%',lvTop(P,'up')==4&&Math.abs(mulBox(P,mk('poke',0))-1.4)<1e-9);
 render();ok('画面は合計で出て、内訳も分かる',lvTxts(P)[0]=='増強40%(10%残3・10%残2・20%残1)'&&/増強40%/.test(document.getElementById('app').innerHTML),lvTxts(P));
 lvTick(P);ok('20%の分だけ先に切れる',lvTop(P,'up')==2&&P.st.lv.up.length==2);lvTick(P);ok('次の10%も切れる',lvTop(P,'up')==1);lvTick(P);ok('全部切れると消える',!P.st.lv);
 lvAdd(P,'up',2,2);lvAdd(P,'down',1,2);ok('増強と弱化は差し引き',Math.abs(mulBox(P,mk('poke',0))-1.1)<1e-9);P.st={};
 for(const k of ['up','ddown','bup']){for(let i=0;i<4;i++)lvAdd(P,k,4,2);ok(LVN[k]+'は+100%まで',lvTop(P,k)==10&&/上限/.test(lvTxts(P).find(t=>t.includes(LVN[k]))))}
 for(const k of ['down','dred','bdown']){for(let i=0;i<4;i++)lvAdd(e,k,2,2);ok(LVN[k]+'は-50%まで',lvTop(e,k)==5)}
 e.st={};lvAdd(e,'dred',8,3);ok('1つだけで上限を超えるもの(風フェレアの部下)はそのまま効く',lvTop(e,'dred')==8);lvAdd(e,'dred',2,3);ok('その上には重ならない',lvTop(e,'dred')==8);e.st={};
 P.st={};lvAdd(P,'fatigue',1,1);lvAdd(P,'fatigue',1,1);ok('疲労は重ならず、同じ量ならターンが延びる',lvTop(P,'fatigue')==1&&P.st.lv.fatigue[0].t==2);P.st={};
 {lvAdd(P,'up',4,Infinity);for(let i=0;i<5;i++)lvAdd(P,'up',4,Infinity);for(let i=0;i<5;i++)lvTick(P);ok('ずっと続く増強も+100%で止まる',lvTop(P,'up')==10);P.st={}}
 ok('カードの文が%',/増強40%を2ターン分/.test(fx(mk('closeIn',0)))&&/被ダメージ増加20%をそれぞれ1・2・3ターン分/.test(fx(mk('aqua',2))),[fx(mk('closeIn',0)),fx(mk('aqua',2))]);
 ok('キドシアの増強は3ターン',ENEMY.ZP.acts[1].ops[1].join()=='lv,up,2,3,敵');
 {bt('B','B');['up','ddown','bdown'].forEach(k=>{lvAdd(P,k,2,2);lvAdd(G.es[0],k,2,2)});lvAdd(P,'down',1,1);render();const f=[...document.querySelectorAll('.hd .chs,.foe .fs')];ok('自分と敵のバフの札が全部出て、2行目も切れない',f.reduce((a,o)=>a+o.querySelectorAll('.ch').length,0)==7&&f.every(o=>getComputedStyle(o).overflow=='visible'),f.map(o=>o.textContent))}
 {const bad=Object.keys(T).filter(id=>/Lv\d/.test(withP(()=>cdHtml(mk(id,0),true)))),b2=[...NR.filter(r=>/Lv\d/.test(r.d||'')).map(r=>r.id)];ok('カード・ナチュリファクトの文にLvが残っていない',!bad.length&&!b2.length,[bad,b2])}
 return out}],
['補助カードと活かすカード20種(12-27)',async()=>{const out=[];const ok=(n,c,x)=>out.push((c?'OK  ':'NG  ')+n+(x!==undefined&&!c?' → '+JSON.stringify(x):''));if(!T.kiai)return ['OK  (本体だけの確認)'];
 FX.speed=Object.keys(FX.sc).find(k=>!FX.sc[k])||FX.speed;
 const N20=['kiai','jaku','iya','yusa','ashiba','yoin','soko','oban','nikka','nori','zen','renda','iki','oi','rentai','nagi','yatsu','bin','nimai','shin'];
 const nu=x=>x&&typeof x=='object'&&'b' in x?val(x):x,W=id=>nu(T[id].pw[0]),Q=(id,k)=>T[id].ops.find(q=>q[0]==k)||[];   // 数値は表から読む(調整しても、テストはそのままで通る)
 const bt=(es,pt=[0,1,2,3])=>{PARTY=[...pt];expStart();CRS.ex.t='b';FIGHT.t={n:'t',es};init('t');G.es.forEach(e=>{e.act={n:'x',ops:[]}});P.bl=0;P.st={}},E=()=>G.es,use=async(id,o=0,e)=>{const c=typeof id=='string'?mk(id,o):id;c._u=0;if(e)PRE=e;const r=await useCard(c);PRE=null;return [r,c]};
 const D=(o,p)=>pow(V(statv(o,'atk')),V(p),mulBox(P,null)),B=(o,p)=>pow(V(statv(o,'def')),V(p),val(CFG.bmul)*barBox(P)),sum=()=>E().reduce((a,e)=>a+e.hp,0),row=(...ids)=>ids.forEach((id,l)=>{const c=mk(id,0);c.z='lane';c.col=l;Z.lane[l][0]=c});
 let pick=0;window.tpCard=async(m,a,c)=>a.length?pick:null;window.tpEnemy=async()=>alive()[0];window.choose=async(m,o)=>o[0]&&o[0].v;
 // 表
 ok('20種とも、カード・強化版・文・印がある',N20.every(id=>T[id]&&T[T[id].up]&&withN(()=>fxHome(mk(id,0))).length>4&&withN(()=>kvL(mk(id,0))).length>0),N20.filter(id=>!T[id]||!T[T[id].up]));
 ok('20種とも、はじめからの仲間のうち2体以上が持つ',N20.every(id=>SPECIES.filter(s=>s.plus.includes(id)).length>1),N20.filter(id=>SPECIES.filter(s=>s.plus.includes(id)).length<2));
 ok('強化版は、元と違う(数字かコスト)',N20.every(id=>{const a=T[id],b=T[a.up];return JSON.stringify([a.co,a.pw,a.ops,a.en])!=JSON.stringify([b.co,b.pw,b.ops,b.en])}));
 {const bad=[];[...N20,...N20.map(id=>T[id].up)].forEach(id=>{const h=withP(()=>cdHtml(mk(id,0),true));if(/undefined|NaN|\{[^}]*\}|\[object/.test(h.replace(/<[^>]+>/g,'')))bad.push(id)});ok('カード詳細に穴の空いた文が無い',!bad.length,bad)}
 // 付けるカード
 bt(['B','B']);{const q=Q('kiai','lv');await use('kiai');ok('気合い: 増強20%を2ターン',q[2]==2&&q[3]==2&&lvTop(P,'up')==q[2]&&P.st.lv.up[0].t==q[3],P.st.lv);await use('kiai');ok('気合い: 2枚で重なる',lvTop(P,'up')==q[2]*2)}
 bt(['B','B']);{const q=Q('jaku','lv');await use('jaku',0,E()[1]);ok('弱点さがし: 選んだ敵だけ被ダメージ増加',lvTop(E()[1],'ddown')==q[2]&&!lvTop(E()[0],'ddown'))}
 bt(['B','B']);{await use('iya',0,E()[0]);ok('いやがらせ: 弱化・被ダメージ増加・バリア脆化の3種類',lvKinds(E()[0],0)==3&&['down','ddown','bdown'].every(k=>lvTop(E()[0],k)==1&&E()[0].st.lv[k][0].t==2));ok('いやがらせ: カード面は1行にまとまる',/弱化・被ダメージ増加・バリア脆化10%を2ターン分/.test(fx(mk('iya',0)).replace(/<[^>]+>/g,'')),fx(mk('iya',0)))}
 bt(['B']);{const h=E()[0].hp;await use('yusa',0,E()[0]);ok('揺さぶり: 攻撃して弱化',h-E()[0].hp==D(0,W('yusa'))&&lvTop(E()[0],'down')==Q('yusa','lv')[2])}
 bt(['B']);{const b=B(0,W('ashiba'));await use('ashiba');ok('足場固め: バリアのあとにバリア強化が付く',P.bl==b&&lvTop(P,'bup')==Q('ashiba','lv')[2],[P.bl,b])}
 bt(['B']);{const c=mk('yoin',0);ok('余韻: バフが無いと使えない',!canUse(c)&&/バフ/.test(noUse(c)));lvAdd(P,'up',2,1);lvAdd(P,'up',1,3);lvAdd(P,'bup',1,2);lvAdd(P,'down',1,1);ok('余韻: バフがあれば使える',canUse(c));await use(c);const n=Q('yoin','lvUp')[1];ok('余韻: バフ全部の残りターンが延び、デバフはそのまま',P.st.lv.up.map(q=>q.t).sort().join()==[1+n,3+n].sort().join()&&P.st.lv.bup[0].t==2+n&&P.st.lv.down[0].t==1,P.st.lv);
  P.st={};lvAdd(P,'down',2,2);ok('余韻: デバフだけでは使えない',!canUse(c))}
 bt(['B']);{const c=mk('soko',0);ok('底力: 増強が無いと使えない',!canUse(c));lvAdd(P,'bup',2,2);ok('底力: ほかのバフだけでも使えない',!canUse(c));lvAdd(P,'up',2,3);lvAdd(P,'up',1,1);await use(c);ok('底力: 今の増強が2倍になる',lvTop(P,'up')==6&&P.st.lv.up.some(q=>q.L==3&&q.t==Q('soko','lvDup')[2]),P.st.lv);await use('soko');ok('底力: 上限は+100%',lvTop(P,'up')==LVCAP.up)}
 bt(['B']);{const co=id=>cost('take',mk(id,0)),a=[co('poke'),co('dfL'),co('nagi'),co('dfS')];await use('oban');ok('大盤振る舞い: コスト2以上だけ1下がる',co('dfL')==Math.max(1,a[1]-1)&&co('nagi')==a[2]-1&&co('poke')==a[0]&&co('dfS')==a[3]&&a[0]==1,[a,co('dfL'),co('nagi'),co('poke')]);await use('oban');ok('大盤振る舞い: 重ねると、さらに下がるが1まで',co('nagi')==Math.max(1,a[2]-2)&&co('dfL')==1,[co('nagi')]);render();ok('大盤振る舞い: 状態の一覧に出る',meSt().some(t=>/コスト2以上は-2/.test(typeof t=='string'?t:JSON.stringify(t))),meSt());start();ok('大盤振る舞い: 次のターンには戻る',co('nagi')==a[2]&&co('dfL')==a[1])}
 // パッシブ
 bt(['B','B']);{E().forEach(e=>e.hp=900);await use('nikka');ok('勇猛: すぐ増強10%。持続X',lvTop(P,'up')==1&&P.st.lv.up[0].t==Infinity&&T.nikka.n=='勇猛'&&T.nikka.cat=='パッシブスキル',P.st.lv);for(let i=0;i<4;i++)await endTurn();ok('勇猛: ずっと続き、増えない',lvTop(P,'up')==1,P.st.lv);await use('nikka');ok('勇猛: 2枚目は重なる',lvTop(P,'up')==2);ok('勇猛: 文に持続X',/増強10%を戦闘中ずっと\(持続X\)得る/.test(fx(mk('nikka',0))),fx(mk('nikka',0)))}
 bt(['B','B']);{await use('nori',2);const d=()=>D(2,Q('nori','pass')[2]);let h=sum();const w=d();lvGive('card','bup',1,2,[P]);ok('調子に乗る: バフを得るたび、ランダムな敵1体にダメージ',h-sum()==w,[h-sum(),w]);h=sum();const w0=d();lvGive('card','up',2,2,[P]);ok('調子に乗る: 増強のあとは、その増強もかかる',h-sum()==d()&&d()>w0,[h-sum(),w0,d()]);
  h=sum();lvGive('enemy','down',1,2,[P]);lvGive('card','ddown',1,2,[E()[0]]);ok('調子に乗る: 自分のデバフ・敵への付与では動かない',h==sum());E()[0].bl=9999;E()[1].bl=9999;const b=E()[0].bl+E()[1].bl;lvGive('card','bup',1,2,[P]);ok('調子に乗る: 敵のバリアで防がれる',h==sum()&&E()[0].bl+E()[1].bl<b)}
 // 活かすカード
 bt(['B']);{let h=E()[0].hp;await use('zen',0,E()[0]);const a=h-E()[0].hp;ok('全力: 増強なし',a==D(0,W('zen')),a);lvAdd(P,'up',3,3);const c=mk('zen',0);E()[0].hp=h=900;await use(c,0,E()[0]);const q=Q('zen','pwBy');ok('全力: 増強10%ごとに威力が上がり、増強もかかる',h-E()[0].hp==D(0,q[2]+q[3]*3),[h-E()[0].hp,D(0,q[2]+q[3]*3)])}
 bt(['B']);{E()[0].hp=900;await use('renda',0,E()[0]);ok('連打: 5回',900-E()[0].hp==5*D(0,W('renda'))&&Q('renda','hit')[2]==5)}
 bt(['B']);{E()[0].hp=900;let e=G.en;await use('iki',0,E()[0]);const a=G.en-e;lvAdd(P,'up',1,2);e=G.en;await use('iki',0,E()[0]);ok('勢い: 増強がある時だけスタミナ1',a==0&&G.en-e==1,[a,G.en-e])}
 bt(['B']);{E()[0].hp=900;const q=Q('oi','pwBy');await use('oi',0,E()[0]);const a=900-E()[0].hp;E()[0].hp=900;['down','ddown','bdown'].forEach(k=>lvAdd(E()[0],k,1,2));lvAdd(E()[0],'down',1,2);lvAdd(E()[0],'up',1,2);await use('oi',0,E()[0]);const w=rd(D(0,q[2]+q[3]*3)*1.1);ok('追い打ち: デバフの種類ごとに上がる(重なりとバフは数えない)',a==D(0,q[2])&&Math.abs(900-E()[0].hp-w)<=1,[a,900-E()[0].hp,w])}
 bt(['B','B','B']);{E().forEach(e=>e.hp=900);const [x,y,z]=E();lvAdd(x,'down',2,2);lvAdd(x,'ddown',1,3);lvAdd(x,'up',3,3);lvAdd(y,'down',1,1);await use('rentai',0,x);ok('連帯責任: デバフだけが、同じ量と残りターンでほかの敵にも付く',lvTop(y,'down')==3&&lvTop(z,'down')==2&&z.st.lv.down[0].t==2&&z.st.lv.ddown[0].t==3&&!lvTop(z,'up')&&lvTop(x,'down')==2&&y.hp==900,[x.st.lv,y.st.lv,z.st.lv]);
  x.hp=1;await use('rentai',0,x);ok('連帯責任: その攻撃で倒しても移る',x.dead&&lvTop(z,'down')==4,z.st.lv)}
 bt(['B','B']);{E().forEach(e=>e.hp=900);await use('nagi');ok('なぎ払い: 敵全体に2回',E().every(e=>900-e.hp==2*D(0,W('nagi'))))}
 bt(['B']);{const q=Q('yatsu','mvPw');E()[0].hp=900;row('poke','dfL','nagi','poke','poke');pick=2;const n=Z.disc.length;await use('yatsu',0,E()[0]);ok('八つ当たり: 捨てたカードのコスト×威力',900-E()[0].hp==D(0,q[1]+q[2]*nu(T.nagi.co))&&Z.disc.some(c=>c.id=='nagi')&&Z.lane[2][0]&&Z.lane[2][0].id!='nagi',[900-E()[0].hp,D(0,q[1]+q[2]*3)]);
  const al=Object.keys(T).find(id=>T[id].allE&&T[id].ops&&!T[id].upOf);E()[0].hp=900;G.en=2;row(al,'poke','poke','poke','poke');pick=0;const c=mk('yatsu',0);await use(c,0,E()[0]);ok('八つ当たり: コストALLは残りスタミナの数',900-E()[0].hp==D(0,q[1]+q[2]*2),[al,900-E()[0].hp]);fx(c);ok('八つ当たり: 使ったあとは元の数字に戻る',val(c.pw[0])==q[1]);
  pick=null;const h=E()[0].hp,[r]=await use('yatsu',0,E()[0]);ok('八つ当たり: 選ぶのをやめると、使わなかったことになる',!r&&E()[0].hp==h,r);pick=0;Z.lane.forEach(L=>L.length=0);Z.up.forEach&&Z.up.forEach(L=>L.length=0);Z.deck.length=0;const [r2]=await use('yatsu',0,E()[0]);ok('八つ当たり: 捨てるカードが無ければ、攻撃だけ',r2!==false&&h-E()[0].hp==D(0,q[1]),[r2,h-E()[0].hp])}
 bt(['B']);{const q=Q('bin','pwBy');await use('bin');const a=P.bl;P.bl=0;lvAdd(P,'up',1,2);lvAdd(P,'up',1,2);lvAdd(P,'dred',1,2);lvAdd(P,'down',1,2);const w=B(0,q[2]+q[3]*2);await use('bin');ok('便乗: バフの種類ごとに上がる(重なりとデバフは数えない)',a==B(0,q[2])&&P.bl==w,[a,P.bl,w])}
 bt(['B']);{const c=mk('nimai',0);ok('二枚重ね: バリアが無いと使えない',!canUse(c));P.bl=30;P.pb=[{n:12,t:2}];lvAdd(P,'bup',5,2);ok('二枚重ね: バリアがあれば使える',canUse(c));render();const t=fx(c);await use(c);ok('二枚重ね: 持続バリアも足した量を得る(バリア強化はかからない)',P.bl==72&&/42/.test(t.replace(/<[^>]+>/g,'')),[P.bl,t]);ok('二枚重ね: ディフェンスに分かれる',T.nimai.cat=='ディフェンス')}
 bt(['B']);{lvAdd(P,'bdown',3,3);lvAdd(P,'down',2,2);lvAdd(P,'fatigue',1,2);lvAdd(P,'up',1,2);const c=mk('shin',0),t=amt(c);await use(c);ok('深呼吸: デバフと疲労を消してからバリア(表示と同じ量)',!lvKinds(P,0)&&!lvTop(P,'fatigue')&&lvTop(P,'up')==1&&P.bl==t&&t==B(0,W('shin')),[P.st.lv,P.bl,t]);await use('shin');ok('深呼吸: デバフが無くてもバリアは得る',P.bl==t*2)}
 // 報酬
 {const u=N20.filter(id=>!isRa(T[id]));PARTY=[0,1,2,3];const r=rewSets(false).map(s=>s.id);ok('報酬の3択に出る(最初の4体が出せるもの)',u.filter(id=>PARTY.some(o=>appear(id,o))).every(id=>r.includes(id)),u.filter(id=>!r.includes(id)));PARTY=[8,10,1,2];ok('底力はレアの3択にだけ出る',rewSets(true).some(s=>s.id=='soko')&&!rewSets(false).some(s=>s.id=='soko'))}
 return out}],
['敵キャラの味方版8体と特性(12-27)',async()=>{const out=[];const ok=(n,c,x)=>out.push((c?'OK  ':'NG  ')+n+(x!==undefined&&!c?' → '+JSON.stringify(x):''));if(typeof CTR=='undefined')return ['OK  (本体だけの確認)'];
 FX.speed=Object.keys(FX.sc).find(k=>!FX.sc[k])||FX.speed;
 const I8=[7,8,9,10,11,12,13,14],app=()=>document.getElementById('app').textContent,nu=x=>x&&typeof x=='object'&&'b' in x?val(x):x,TV=k=>nu(CTR[k].v);
 const bt=(es,pt)=>{PARTY=[...pt];expStart();CRS.ex.t='b';FIGHT.t={n:'t',es};init('t');G.es.forEach(e=>{e.act={n:'x',ops:[]}});P.bl=0;P.st={}},E=()=>G.es,use=async(id,o=0,e)=>{const c=typeof id=='string'?mk(id,o):id;c._u=0;if(e)PRE=e;const r=await useCard(c);PRE=null;return [r,c]};
 const D=(o,p)=>pow(V(statv(o,'atk')),V(p),mulBox(P,null)),sum=()=>E().reduce((a,e)=>a+e.hp,0),row=(...ids)=>ids.forEach((id,l)=>{const c=mk(id,0);c.z='lane';c.col=l;Z.lane[l][0]=c});
 window.tpCard=async(m,a,c)=>a.length?0:null;window.tpEnemy=async()=>alive()[0];window.choose=async(m,o)=>o[0]&&o[0].v;
 // 表
 ok('味方版の8体が、はじめから仲間にいる',SPECIES.filter(s=>s.ini).length==8&&I8.every(i=>CH[i]&&UNITS[i].sp==i&&ENEMY[SPECIES[i].src]&&ENEMY[SPECIES[i].src].n==SPECIES[i].n),I8.map(i=>CH[i]&&CH[i].n));
 {const bad=[];I8.forEach(i=>{const s=SPECIES[i],n=s.cards.reduce((a,[,k])=>a+val(k),0);if(n!=6)bad.push(s.n+' 枚数'+n);if(!CTR[s.trt])bad.push(s.n+' 特性');if(s.plus.some(id=>!T[id]||!T[id].ops))bad.push(s.n+' plus');if(new Set(s.plus).size!=s.plus.length)bad.push(s.n+' plusの重なり');const m=Object.keys(T).filter(id=>T[id].ops&&!T[id].ask&&appear(id,i)).length;if(m<12)bad.push(s.n+' 出るカード'+m)});ok('8体とも デッキ6枚・特性あり・報酬に出るカード12種以上',!bad.length,bad)}
 ok('特性は8体で全部違い、最初の4体には無い',new Set(I8.map(i=>SPECIES[i].trt)).size==8&&[0,1,2,3].every(i=>!chTr(i)));ok('アクティブスキルは2つだけ',Object.keys(ASK).join()=='1,7'&&!!T[ASK[7].card]);
 ok('数値は表のまま(星の上振れは付かない)',I8.every(i=>!UNITS[i].star&&['hp','atk','def'].every(k=>val(CH[i][k])==val(SPECIES[i][k]))),I8.map(i=>[UNITS[i].star,val(CH[i].hp)]));ok('味方版の8体は、数値の表(SCSP)と二重になっていない',I8.every(i=>!SCSP[SPECIES[i].src]));
 {const S=SPECIES.map((s,i)=>({n:s.n,p:Object.keys(T).filter(id=>T[id].ops&&!T[id].ask&&appear(id,i))})).slice(7,15),al=S.every(a=>S.every(b=>a===b||a.p.filter(x=>!b.p.includes(x)).length>=5));ok('8体の出るカードは、どの2体も5種以上違う',al)}
 // 寝だめ・寝返り
 bt(['B','B'],[7,0,2,3]);{RUN.ask={};G.en=0;emit('turnEnd');const a=RUN.ask[7]||0;G.en=3;emit('turnEnd');ok('寝だめ: 余ったスタミナの分だけチャージ',a==0&&RUN.ask[7]==3*TV('nedame'),RUN.ask);G.en=9;emit('turnEnd');ok('寝だめ: チャージは必要量まで',RUN.ask[7]==val(ASK[7].need),RUN.ask);E().forEach(e=>e.hp=900);await useAsk(7);ok('寝返り: 敵全体に攻撃して、チャージは0',E().every(e=>900-e.hp==D(7,nu(T.negaeri.pw[0])))&&RUN.ask[7]==0,[E().map(e=>e.hp),RUN.ask])}
 // 前のめり
 bt(['B'],[8,0,2,3]);{E()[0].hp=900;G.tc={};await endTurn();ok('前のめり: ディフェンスを使わないと、次の自分のターンに増強20%',TV('maenome')==2&&lvTop(P,'up')==TV('maenome'),P.st.lv);G.tc={ディフェンス:1};await endTurn();ok('前のめり: 1ターンで切れ、使ったターンには付かない',!lvTop(P,'up'),P.st.lv)}
 // 大物ねらい
 bt(['B'],[9,0,2,3]);{E()[0].hp=900;const f=async id=>{const e=G.en;row(id,'poke','poke','poke','poke');G.en=9;await take(0,'u');return G.en-9+cost('take',mk(id,0))};const a=await f('dfL'),b=await f('nagi'),c=await f('nagi');ok('大物ねらい: コスト3以上でスタミナ1、1ターンに1回だけ',a==0&&b==TV('oomono')&&c==0,[a,b,c]);await endTurn();G.cut=1;const d=await f('nagi');ok('大物ねらい: 次のターンはまた働く。コストが下がっていても、元のコストで数える',d==TV('oomono'),d)}
 // もう一曲
 bt(['B'],[10,0,2,3]);{await use('kiai');ok('もう一曲: バフが1ターン長い',P.st.lv.up[0].t==T.kiai.ops[0][3]+TV('encore'));lvGive('enemy','down',1,2,[P]);await use('jaku',0,E()[0]);ok('もう一曲: デバフと敵への付与は、そのまま',P.st.lv.down[0].t==2&&E()[0].st.lv.ddown[0].t==T.jaku.ops[1][3]);await use('soko');ok('もう一曲: 底力で増えた分も長い',P.st.lv.up[1].t==T.soko.ops[0][2]+TV('encore'),P.st.lv.up)}
 bt(['B'],[8,10,2,3]);{E()[0].hp=900;G.tc={};await endTurn();ok('前のめり+もう一曲: 特性で得たバフも延びる',lvTop(P,'up')==TV('maenome')&&P.st.lv.up[0].t==1+TV('encore'),P.st.lv)}
 // ついで斬り
 bt(['B','B'],[11,0,2,3]);{E().forEach(e=>e.hp=900);row('poke','poke','poke','poke','poke');let h=sum();await use('yatsu',11,E()[0]);const w=D(11,60+60*1)+D(11,TV('tsuide'));ok('ついで斬り: 効果で捨てた時にダメージ',h-sum()==w,[h-sum(),w]);h=sum();emit('turnEnd');G.tc={ディフェンス:1};const f=LVL().map(L=>L[0]).filter(Boolean).length;await endTurn();ok('ついで斬り: ターン終了のスライドでは働かない',f>0&&h==sum(),[h,sum()])}
 // 鱗粉
 bt(['B','B'],[12,0,2,3]);{E().forEach(e=>e.hp=900);const w=()=>rd(D(12,TV('rinpun'))*(1+lvTop(E()[0],'ddown')/10));let h=E().map(e=>e.hp);await use('yusa',0,E()[0]);ok('鱗粉: デバフを付けた敵にダメージ',h[0]-E()[0].hp==D(0,nu(T.yusa.pw[0]))+D(12,TV('rinpun'))&&E()[1].hp==h[1],[h[0]-E()[0].hp]);h=E().map(e=>e.hp);await use('iya',0,E()[1]);ok('鱗粉: 3種類付けると3回',h[1]-E()[1].hp>=3*D(12,TV('rinpun')),h[1]-E()[1].hp);
  h=sum();lvGive('enemy','ddown',1,2,[E()[0]]);lvGive('card','up',1,2,[P]);ok('鱗粉: 敵が自分に付けたもの・自分のバフでは働かない',h==sum())}
 // 漏電
 bt(['B','B'],[13,0,2,3]);{E().forEach(e=>e.hp=900);const j=mk(Object.keys(T).find(id=>isLab(T[id],'妨害')&&T[id].k=='jk'),0);Z.disc.push(j);j.z='disc';move(j,'gone');ok('漏電: 妨害カードが消滅すると、敵全体にダメージ',E().every(e=>900-e.hp==D(13,TV('rouden'))),E().map(e=>e.hp));const h=sum(),k=mk('poke',0);Z.disc.push(k);k.z='disc';move(k,'gone');ok('漏電: ほかのカードの消滅では働かない',h==sum())}
 // 重ね着
 bt(['B'],[14,0,2,3]);{P.bl=41;start();ok('重ね着: 残ったバリアの50%が次のターンへ',P.bl==rd(41*TV('kasane')/100),P.bl);PARTY=[0,1,2,3];P.bl=40;start();ok('出撃していない仲間の特性は働かない',P.bl==0)}
 // ターンの終わりに、特性・パッシブ・スライドで倒した時
 {const w=async()=>{for(let i=0;i<400&&busy;i++)await new Promise(r=>setTimeout(r,5))};bt(['B'],[8,0,2,3]);await use('nori',8);E()[0].hp=1;const hp=P.hp,t=G.turn;busy=false;A('e');await w();ok('ターン終了時の特性とパッシブで全員倒したら、敵は動かずに勝ち',G.over=='勝利!'&&P.hp==hp&&G.turn==t&&!!G.rew,[G.over,hp-P.hp,G.turn-t]);
  bt(['slime'],[1,0,2,3]);E()[0].hp=1;Z.lane.forEach((L,l)=>{const c=mk(l?'poke':'discharge',1);c.z='lane';c.col=l;L[0]=c});const t2=G.turn;busy=false;A('e');await w();ok('スライドで倒した敵が仲間を呼んだら、戦いは続き、次のターンになる',!G.over&&G.turn==t2+1&&foes().length==3&&Z.lane.every(L=>L.length==3),[G.over,G.turn-t2,foes().length,Z.lane.map(L=>L.length)])}
 // スカウトした同じ敵も、同じカードと特性
 const get=(id,up=0)=>gainInd({id,n:ENEMY[id].n,up:{hp:up,atk:up,def:up},tr:[],star:0});
 G=null;CRS=null;{const m=get('mole'),n0=SPECIES.length;ok('スカウトした個体は、表の同じ行になる(種族は増えない)',UNITS[m].sp==14&&n0==SPECIES.length&&n0==15&&chTr(m)===CTR.kasane&&ctot(m)==6&&appear('nimai',m),[UNITS[m].sp,n0]);bt(['B'],[14,m,2,3]);P.bl=40;start();ok('重ね着が2体いると、残りの分にもう一度かかる',P.bl==30,P.bl)}
 G=null;CRS=null;{const n=get('nemu',10);bt(['B','B'],[7,n,2,3]);RUN.ask={};G.en=2;emit('turnEnd');ok('寝だめ: 2体とも自分のチャージを得る',RUN.ask[7]==2&&RUN.ask[n]==2,RUN.ask);RUN.ask[n]=val(ASK[7].need);E().forEach(e=>e.hp=900);await useAsk(n);ok('スカウトした個体のアクティブスキルは、その個体の攻撃力で働く',RUN.ask[n]==0&&RUN.ask[7]==2&&E().every(e=>900-e.hp==D(n,nu(T.negaeri.pw[0])))&&D(n,600)>D(7,600),[E().map(e=>e.hp)]);render();ok('アクティブスキルのボタンが2体とも出る',document.querySelectorAll('#app .skb,#app [data-ask]').length>=2||(app().match(/寝返り/g)||[]).length>=2)}
 G=null;CRS=null;{const b=get('buta');ok('味方版の行が無い敵は、今まで通り(カードと特性なし)',ctot(b)==0&&!chTr(b)&&UNITS[b].sp>=15)}
 // 画面
 PARTY=[0,1,2,3];{const bad=[];I8.forEach(i=>{CHI=i;charaUI(i);const t=app();if(!t.includes(chTr(i).n)||!t.includes(trTx(i).slice(0,8))||!t.includes('報酬で出るカード')||!t.includes(T[SPECIES[i].plus[0]].n))bad.push(i)});ok('キャラ詳細に、特性と報酬で出るカードが出る',!bad.length,bad);CHI=0;charaUI(0);ok('最初の4体は、特性の欄が無い',!/特性/.test(app())&&/報酬で出るカード/.test(app()));CHI=-1}
 {team();charaTap(8);ok('入れ替えの案内に、選んだ仲間の特性が出る',app().includes(CTR.maenome.n)&&app().includes('ディフェンスカードを使わず'));SWAP=-1;const o=chOrd();ok('一覧の並び: 最初の4体→味方版の8体→それ以外',o.slice(0,12).join()=='0,1,2,3,7,8,9,10,11,12,13,14',o)}
 {TUTP={b:CH.length-1};ok('チュートリアルで仲間にした子は、一覧の先頭に出る',chOrd()[0]==CH.length-1&&chOrd()[1]==0);TUTP=null}
 ok('味方版の8体と、同じ敵の色は同じ',I8.every(i=>chC(i)==hue(SPECIES[i].src)));
 {const c=I8.map(chC);ok('8体の色は、みな違う',new Set(c).size==8,c)}
 {const d=rollInd('BR');ok('スカウトの詳細に特性が出る',indDet(d).includes(CTR.tsuide.n));ok('特性の無い敵には出ない',!/trN/.test(indDet(rollInd('buta'))))}
 {bt(['B'],[7,8,9,10]);render();ok('状況の画面に、出撃中の特性が出る',I8.slice(0,4).every(i=>uiParty().includes(chTr(i).n)))}
 // 専用カード
 ok('専用カード: 1つの種族だけが持つもの',grOwn('flash')==(SPECIES.filter(s=>s.plus.includes('flash')).length==1)&&N1('hunt')&&!grOwn('kiai'));function N1(id){return !grOwn(id)}
 return out}],
['味方が増える前のセーブ(12-27)',async()=>{const out=[];const ok=(n,c,x)=>out.push((c?'OK  ':'NG  ')+n+(x!==undefined&&!c?' → '+JSON.stringify(x):''));if(typeof CTR=='undefined')return ['OK  (本体だけの確認)'];
 const get=(id,up=0)=>gainInd({id,n:ENEMY[id].n,up:{hp:up,atk:up,def:up},tr:[],star:0});G=null;CRS=null;
 const b=get('buta',5),n=get('nemu',10),k=get('koro');PARTY=[0,b,n,3];ADJ={'0:poke':1,[n+':poke']:1};grOf(b).lv=4;grApply(b);GR.xp=777;expStart();RUN.ask={1:3,[n]:2};CRS.ex.scr='map';CRS.deck.push(mk('beast',b));
 const o=JSON.parse(saveText()),d=SPECIES.filter(s=>s.ini).length,old=JSON.parse(JSON.stringify(o)),g=i=>i==null?i:i>=7+d?i-d:i,key=m=>Object.fromEntries(Object.entries(m||{}).map(([q,v])=>{const [i,...r]=q.split(':');return [[g(+i),...r].join(':'),v]}));
 ok('今のセーブには、最初からいる種族の数が入る',o.n0==15&&d==8,[o.n0,d]);
 // 前の版の形に直す: 味方版の8体が無く、スカウトしたネムリダケは、表の外の行を持つ
 delete old.n0;old.units.splice(7,d);const nr={...JSON.parse(JSON.stringify(SPECIES[7])),plus:[],cards:[],trt:undefined,ini:undefined};old.species=[old.species[0],nr,old.species[1]];old.units.forEach((u,i)=>{if(i>=7)u.sp=i});old.party=old.party.map(g);old.adj=key(old.adj);old.run.ask=key(old.run.ask);old.crs.deck.forEach(c=>{if(c.o!=null)c.o=g(c.o)});if(old.crs.sb)old.crs.sb=key(old.crs.sb);
 const nm=PARTY.map(i=>CH[i].n+val(CH[i].atk)),lv=grLv(b);ok('前の形のセーブが読める',loadText(JSON.stringify(old)));
 ok('編成・レベル・星がそのまま',PARTY.map(i=>CH[i].n+val(CH[i].atk)).join()==nm.join()&&grLv(b)==lv&&GR.xp==777,[PARTY,PARTY.map(i=>CH[i]&&CH[i].n),nm]);
 ok('味方版の8体が仲間に加わる',CH.length==15+3&&[7,8,9,10,11,12,13,14].every(i=>UNITS[i].sp==i&&CH[i].n==SPECIES[i].n),CH.map(c=>c.n));
 ok('前にスカウトしたネムリダケに、カードと特性が付く',UNITS[n].sp==7&&chTr(n)===CTR.nedame&&ctot(n)==6-val(SPECIES[7].cards[0][1])+ADJ[n+':poke'],[UNITS[n].sp,ctot(n)]);
 ok('ほかのスカウトした仲間は、今まで通り',SPECIES[UNITS[b].sp].src=='buta'&&SPECIES[UNITS[k].sp].src=='koro'&&ctot(b)==0,[UNITS[b],UNITS[k]]);
 ok('チャージと、デッキのカードの持ち主も合っている',RUN.ask[1]==3&&RUN.ask[n]==2&&CRS.deck[CRS.deck.length-1].id=='beast'&&CRS.deck[CRS.deck.length-1].o==b,[RUN.ask,CRS.deck[CRS.deck.length-1].o,b]);
 const t=saveText();ok('もう一度保存して読んでも同じ',!!t&&loadText(t)&&saveText()==t&&CH.length==18);
 return out}],
['理力と理術(12-28)',async()=>{const out=[];const ok=(n,c,x)=>out.push((c?'OK  ':'NG  ')+n+(x!==undefined&&!c?' → '+JSON.stringify(x):''));if(!T.hallo)return ['OK  (本体だけの確認)'];
 FX.speed=Object.keys(FX.sc).find(k=>!FX.sc[k])||FX.speed;tpEnemy=async()=>alive()[0];
 const bt=(es,pt=[9,13,2,3],nrs=[])=>{PARTY=[...pt];expStart();CRS.ex.t='b';nrs.forEach(i=>nrGet(i,'t'));FIGHT.t={n:'t',es};init('t');G.en=30;G.es.forEach(e=>e.hp=e.mhp=900)},E=()=>G.es,app=()=>document.getElementById('app');
 const put=(l,id,o=9)=>{const c=mk(id,o);c.z='lane';c.col=l;Z.lane[l].unshift(c);return c},use=async(id,o=9)=>{const c=put(0,id,o);G.msg='';await take(0,'u');return c},end=async()=>{E().forEach(e=>{eviews(e).forEach(v=>v.sk=1)});await endTurn()};
 const RI=Object.keys(T).filter(id=>isLab(T[id],'理術')&&!T[id].upOf);
 // 出る・出ない
 ok('理術カードは18種。報酬の16種は2体(エルドラドーク・ランタノクラーゲン)に出る',RI.length==18&&RI.filter(id=>!T[id].noRew).length==16&&RI.every(id=>T[id].noRew||SPECIES.map((s,i)=>i).filter(i=>appear(id,i)).join()=='9,13'),RI);RI.splice(0,99,...RI.filter(id=>!T[id].noRew));
 bt(['B'],[0,1,2,3]);const NRI=NR.filter(r=>r.cond&&r.cond.ri).map(r=>r.id);ok('理術のナチュリファクト5種',NRI.length==5);
 render();ok('理術のキャラがいない: 表示・カード・ナチュリファクトが出ない',!app().querySelector('.rib')&&!riOn()&&![...rewSets(false),...rewSets(true)].some(s=>RI.includes(s.id))&&!nrPool().some(r=>NRI.includes(r.id))&&!/理力/.test(uiBuff()));
 for(const p of [[9,1,2,3],[0,1,2,13]]){bt(['B'],p);render();ok('理術のキャラが'+p.join()+': 全部出る',!!app().querySelector('.rib')&&RI.every(id=>[...rewSets(false),...rewSets(true)].some(s=>s.id==id))&&NRI.every(id=>nrPool().some(r=>r.id==id)))}
 ok('ガチャには出ない',!GACHA.pool.norm.some(x=>NRI.includes(x.id)));ok('強化版が全部ある',RI.every(id=>T[id].up&&T[T[id].up].ri===T[id].ri));
 // 理力
 bt(['B']);ok('戦闘開始時は0',G.ri===0);await use('zoufuku');ok('理力増幅: スタミナ2で理力1',G.ri==1&&G.en==28,[G.ri,G.en]);await end();ok('ターンをまたいで残る',G.ri==1);render();ok('スタミナの上に数が出る',app().querySelector('.rib').textContent=='1');
 {const r=app().querySelector('.rib').getBoundingClientRect(),q=app().querySelector('.pie').getBoundingClientRect();ok('理力の表示は、スタミナのすぐ上',r.bottom<=q.top+2&&q.top-r.bottom<14&&Math.abs(r.left+r.width/2-q.left-q.width/2)<3,[r.bottom,q.top])}
 {const D=[['zoufuku',2,0,2],['hallo',0,1,3,260],['mienai',0,1,3,260],['misairu',0,1,3,180],['arukana',1,0,3,40],['riron',0,0,1],['jigen',1,3,1,210],['muri',0,0,2],['koushi',0,2,2,310],['radio',1,1,2,400],['eichi',0,0,1,30],['oyahole',4,0,1],['akuu',0,1,2],['erutorio',2,0,1],['shouaku',0,1,1],['kyushu',0,0,2],['reipi',0,1,3],['javel',0,0,3,80]];
  D.forEach(([id,co,ri,n,pw])=>ok(T[id].n+': コスト・理力・技威力・枚数',val(mk(id,9).co)==co&&(T[id].ri||0)==ri&&(pw==null||val(mk(id,9).pw[0])==pw)&&(T[id].noRew||val((RPOOL.find(q=>q.id==id)||{}).n||rsetN(id)||RW.set)==n||T[id].pas),[id]));
  ok('レアは理論数学だけ',D.filter(d=>isRa(T[d[0]])).map(d=>d[0]).join()=='riron');ok('理力増幅は強化できない・報酬に出ない',!T.zoufuku.up&&T.zoufuku.noRew==1)}
 bt(['B']);{G.ri=1;let h=E()[0].hp;const n=amt(mk('hallo',9));await use('hallo');ok('ハロウ: 理力1で攻撃',h-E()[0].hp==n&&G.ri==0&&G.en==30&&n==39,[h-E()[0].hp,n]);h=E()[0].hp;const u=(G.uc||{}).hallo;const c=put(0,'hallo');render();SEL2={t:'f',i:0};applySel();ok('理力が無い時はボタンが「捨てる」',/捨てる/.test(document.getElementById('act').textContent));await take(0,'u');ok('ハロウ: 理力が無いと、コスト0で捨てられるだけ',c.z=='disc'&&E()[0].hp==h&&G.en==30&&G.uc.hallo==u&&/捨てました/.test(G.msg),[c.z,G.msg]);const d=await use('mienai');ok('見えざる壁も捨てられる',d.z=='disc'&&!P.bl);const m=await use('misairu');ok('蒼空ミサイルは、理力が無いと使えない',m.z=='lane'&&/理力が足りません\(必要1\)/.test(G.msg),G.msg)}
 bt(['B']);{const c=put(0,'misairu');await take(0,'h');ok('理力が無くてもストックできる',c.z=='hand'&&G.ri==0);await useHand(0);ok('ストックからも、足りないと使えない',c.z=='hand');G.ri=1;await useHand(0);ok('ストックから使う時に払う',c.z=='disc'&&G.ri==0,[c.z,G.ri]);const r=put(0,'radio'),e=G.en;await take(0,'h');ok('ラジオビーム: ストックに入れる時はスタミナだけ払う',c.z=='disc'&&G.en==e-1&&G.ri==0);const w=put(0,'hallo');await take(0,'h');const k=Z.hand.indexOf(w);await useHand(k);ok('ストックのハロウも、理力が無いと捨てられる',w.z=='disc'&&!Z.hand[k])}
 bt(['B','B']);{G.ri=2;const c=put(0,'hallo');tpEnemy=async()=>null;await take(0,'u');ok('対象選びをやめると、理力は減らない',G.ri==2&&c.z=='lane',[G.ri,c.z]);tpEnemy=async()=>alive()[0]}
 bt(['B','B']);{G.ri=5;let h=E().map(e=>e.hp);await use('jigen');ok('次元削除: 理力3+スタミナ1・全体に3回',E().every((e,i)=>h[i]-e.hp==amt(mk('jigen',9))*3)&&Math.abs(amt(mk('jigen',9))-31.5)<=1&&G.ri==2&&G.en==29);h=E().map(e=>e.hp);await use('radio');ok('ラジオビーム: 全体400%',E().every((e,i)=>h[i]-e.hp==60)&&G.ri==1&&G.en==28);await use('misairu');ok('蒼空ミサイル: 全体180%',E().every((e,i)=>h[i]-e.hp==87)&&G.ri==0)}
 for(const id of ['arukana','eichi']){bt(['B']);await use(id);await use(id+'P');ok(T[id].n+': 2回では増えない',G.ri==0);ok(T[id].n+': あと1回と出る',/あと1回/.test(withP(()=>cdBuild(mk(id,9))).sp.join()));await use(id);ok(T[id].n+': 3回で理力1',G.ri==1);await use(id);await use(id);await use(id);ok(T[id].n+': 6回で2',G.ri==2,G.ri)}
 bt(['B']);{const c=await use('riron');ok('理論数学: 理力1・消滅',G.ri==1&&c.z!='disc');await use('rironP');ok('理論数学＋: コスト1で理力2',G.ri==3&&G.en==29);const hp=P.hp;await use('muri');ok('無理: 最大HPの3%で理力1',hp-P.hp==rd(maxHp()*.03)&&G.ri==4,[hp-P.hp]);const n=Z.disc.filter(c=>c.id=='junk').length;await use('kyushu');ok('理力吸収: 理力1・捨て札に駄物3枚',G.ri==5&&Z.disc.filter(c=>c.id=='junk').length==n+3)}
 // 光子シールド
 for(const [n,bl,win] of [['全部防ぐ',300,1],['少し通る',0,0]]){bt(['B']);G.ri=2;await use('koushi');ok('光子シールド: バリア310%('+n+')',P.bl==47&&G.ri==0,P.bl);P.bl=bl?300:5;const h=E()[0].hp;await endTurn();ok('光子シールド: '+n+(win?'と、その敵に170%':'と、何も起きない'),h-E()[0].hp==(win?26:0),[h-E()[0].hp])}
 bt(['B']);{G.ri=2;await use('koushi');await end();P.bl=300;const h=E()[0].hp;await endTurn();ok('光子シールド: 次のターンには残らない',E()[0].hp==h)}
 bt(['B','B']);{G.ri=4;await use('koushi');await use('koushi');P.bl=600;eviews(E()[1]).forEach(v=>v.sk=1);const h=E().map(e=>e.hp);await endTurn();ok('光子シールド: 2枚で2回・攻撃していない敵には出ない',h[0]-E()[0].hp==52&&h[1]==E()[1].hp,[h[0]-E()[0].hp,h[1]-E()[1].hp])}
 // ターンをまたぐもの
 {const run=async id=>{bt(['B']);await use(id);const L=[];for(let i=0;i<7;i++){const r=G.ri;await end();L.push(G.turn+':'+(G.ri-r))}return L.join(' ')};ok('親特異ホール: 3の倍数ターン目',await run('oyahole')=='2:0 3:1 4:0 5:0 6:1 7:0 8:0');ok('親特異ホール＋: 偶数ターン目',await run('oyaholeP')=='2:1 3:0 4:1 5:0 6:1 7:0 8:1')}
 {const run=async(L,n)=>{bt(['B']);G.ri=9;for(const id of L)await use(id);const o=[];for(let i=0;i<n;i++){await end();o.push(G.en-val(CFG.en))}return o.join()};ok('亜空活力炉: 3ターンの間スタミナ+1',await run(['akuu'],4)=='1,1,1,0');ok('亜空活力炉＋: 5ターン・重なる',await run(['akuu','akuuP'],6)=='2,2,2,1,1,0')}
 // エルトリオ
 bt(['B']);{G.ri=4;const p0=amt(mk('poke',9));await use('erutorio');const c=mk('hallo',9),n=amt(c),h=E()[0].hp;ok('エルトリオ: 今の理力1につき+3',amt(mk('poke',9))==p0+12&&xdNow()==12,[amt(mk('poke',9)),p0]);ok('エルトリオ: 払う理力は先に引く',n==39+9,n);await use('hallo');ok('エルトリオ: 書いてある数と同じダメージ',h-E()[0].hp==n,[h-E()[0].hp,n]);const p3=amt(mk('poke',9));await use('poke');ok('エルトリオ: 使っても消えない',amt(mk('poke',9))==p3&&p3==p0+9,[p3]);ok('エルトリオ: 状態に出る',/追加ダメージ\+9/.test(meSt().join()));P.st.xd=20;ok('盟約と足し算',amt(mk('poke',9))==p0+29);await use('poke');ok('盟約の分だけ消える',amt(mk('poke',9))==p0+9);ok('アクティブスキルには足さない',!xdAdd(mk(Object.values(ASK)[0].card,1)))}
 // 空間掌握
 bt(['B']);{const c=[mk('poke',9),mk('dfS',9),mk('dfL',9)];Z.lane[1]=[...c];c.forEach(x=>{x.z='lane';x.col=1});G.ri=9;let h=E()[0].hp;await take(11,'u');ok('ふだんは2段目を使えない',c[1].z=='lane'&&!P.bl);await use('shouaku');render();ok('空間掌握: 2段目が選べる・3段目は選べない',!!app().querySelector('[data-sel="f:11"]')&&!app().querySelector('[data-sel="f:21"]'));await take(21,'u');ok('3段目はまだ使えない',c[2].z=='lane');SEL2={t:'f',i:11};applySel();ok('2段目を選ぶとボタンが出る',!document.getElementById('act').hidden);await take(11,'u');ok('空間掌握: 2段目をプレイ・上のカードは残る',c[1].z=='disc'&&P.bl>0&&Z.lane[1][0]===c[0],c[1].z);await use('shouakuP');const k=Z.lane[1].indexOf(c[2]);await take(k*10+1,'h');ok('空間掌握: 下の段もストックできる',c[2].z=='hand',k);ok('空間掌握＋: 3段目まで',G.rch==3);await end();ok('空間掌握: このターンだけ',G.rch==1);G.ri=9;await use('shouakuP');await use('shouaku');ok('弱い方を後で使っても3段のまま',G.rch==3)}
 // レイピアロ
 bt(['B']);{G.ri=1;await use('reipi');ok('レイピアロ: 1段目が全部エルス・ジャベル',Z.lane.every(l=>l[0].id=='javel'),Z.lane.map(l=>l[0].id));const h=E()[0].hp,c=Z.lane[2][0];await take(2,'u');ok('エルス・ジャベル: 80%・コスト0・使い捨て',h-E()[0].hp==12&&!Z.disc.includes(c)&&!Z.deck.includes(c)&&G.en==30,[h-E()[0].hp,c.z]);G.ri=1;await use('reipiP');ok('レイピアロ＋: エルス・ジャベル＋',Z.lane.every(l=>l[0].id=='javelP'))}
 // ナチュリファクト
 bt(['B'],undefined,['hoshi','dango']);{const L=[G.ri];for(let i=0;i<6;i++){await end();L.push(G.ri)}ok('星砂の小びん: 開始時に1だけ',L.join()=='1,1,1,1,1,1,1',L)}bt(['B','B','B'],undefined,['dango']);{E()[0].hp=E()[1].hp=1;await use('hallo');const a=G.ri;recv(E()[0],99);const b=G.ri;recv(E()[1],99);ok('月見だんご: 戦闘で初めて倒した時だけ理力1',b==1&&G.ri==1,[a,b,G.ri])}
 bt(['B'],undefined,['prism','tenkyu']);{const d=pow(V(pst('atk')),V(100));G.ri=14;const h=E()[0].hp;await use('mienai');ok('分光プリズム: 初めて使った時に全体',h-E()[0].hp==d);await use('mienai');ok('分光プリズム: ターンに1回',h-E()[0].hp==d);const b=P.bl,w=amt(mk('mienai',9),true);await use('mienai');ok('天球儀: 3使うとバリア',P.bl-b==w+pow(V(pst('def')),V(200),val(CFG.bmul)),[P.bl-b,w])}
 bt(['B'],undefined,['madosho']);ok('青チャ理学IA: 理術だけ20%',NR.find(r=>r.id=='madosho').n=='青チャ理学IA'&&nrPw(mk('radio',9))==1.2&&nrPw(mk('radioP',9))==1.2&&nrPw(mk('poke',9))==1);
 // 表示
 bt(['B']);{const c=mk('jigen',9);ok('カードに理力の印',/class="cri"/.test(cdL(c))&&/理力3/.test(cdHtml(c,true))&&/理力/.test(cdBuild(c).kw.join()),cdBuild(c).kw);put(0,'jigen');render();const o=app().querySelector('.r0.nri');ok('足りないカードは印が灰色',!!o);G.ri=2;render();meSheet();ok('自分の状態の板に理力の説明',/理力 2/.test(document.getElementById('sht').textContent));shClose()}
 ok('最初のデッキに、理力増幅が2枚と理力を使うカードが1枚',[[9,'hallo'],[13,'mienai']].every(([i,k])=>ctot(i)==6&&grCnt(i,'zoufuku')==2&&grCnt(i,k)==1),[ctot(9),ctot(13)]);
 // 古いセーブ(無くした理術カード)
 {PARTY=[9,13,0,1];expStart();const n=CRS.deck.length;let t=saveText();t=t.replace(/"id":"zoufuku"/g,'"id":"riya"').replace(/"id":"hallo"/g,'"id":"suiseiP"');let e='';try{loadText(t)}catch(x){e=x.message}ok('古い理術カードは、代わりのカードになる',!e&&CRS&&CRS.deck.length==n&&CRS.deck.every(c=>T[c.id])&&CRS.deck.some(c=>c.id=='radioP')&&CRS.deck.some(c=>c.id=='hallo'),e||CRS&&CRS.deck.map(c=>c.id));ok('読み替え先が全部ある',Object.values(OLDC).every(k=>T[k]))}
 return out}],
['引き裂き・マップ・持ち主で選ぶ強化と除去(12-28)',async()=>{const out=[];const ok=(n,c,x)=>out.push((c?'OK  ':'NG  ')+n+(x!==undefined&&!c?' → '+JSON.stringify(x):''));if(!T.zoufuku)return ['OK  (本体だけの確認)'];
 FX.speed=Object.keys(FX.sc).find(k=>!FX.sc[k])||FX.speed;const app=()=>document.getElementById('app'),q=(s,o=document)=>[...o.querySelectorAll(s)],act=async t=>{A(t);for(let k=0;k<600&&busy;k++)await new Promise(r=>setTimeout(r,1))};
 const go=(L,...es)=>{PARTY=[9,13,0,1];expStart();CRS.ex.L=L;CRS.ex.t='b';FIGHT.t={n:'t',es};init('t');G.es.forEach(e=>e.hp=e.mhp=900);G.en=30;return G.es[0]};
 const all=id=>{Z.lane.forEach((L,j)=>L.forEach((c,r)=>{const n=mk(id,9);n.z='lane';n.col=j;L[r]=n}));Z.up.forEach((L,j)=>L.forEach((c,r)=>{const n=mk(id,9);n.z='up';n.col=j;L[r]=n}));Z.deck=Z.deck.map(()=>{const n=mk(id,9);n.z='deck';return n})};
 // 引き裂き: 最初に出てきたオフェンス1枚も
 {const e=go(2,'BR');all('dfS');Z.deck=['dfS','poke','poke','poke'].map(i=>Object.assign(mk(i,9),{z:'deck'}));e.act=e.acts[0];aimSet();render();ok('最初は狙いなし・出てくる1枚の予告',e.aim.length==0&&!!e.aimN);const a=Z.deck[1],b=Z.deck[2];Z.deck=[Z.deck[0],a,b,Z.deck[3]];
  const S=snap(),c0=Object.assign(mk('dfS',9),{z:'deck'}),c1=Object.assign(mk('poke',9),{z:'deck'}),c2=Object.assign(mk('poke',9),{z:'deck'});Z.deck.push(c0,c1,c2);
  move(c0,'lane',0);ok('ディフェンスは対象にならない',!e.aim.length);move(c1,'lane',1);ok('最初のオフェンス1枚に赤枠',e.aim.length==1&&e.aim[0]===c1&&aimNow().has(c1));move(c2,'lane',2);ok('2枚目は対象にならない',e.aim.length==1);render();ok('予告は赤枠1枚に変わる',/赤枠のカード1枚を捨てさせる/.test(eNext(e))&&!/最初に/.test(eNext(e)),eNext(e));
  P.hp=maxHp();await endTurn();ok('敵のターンに捨てられる・ほかは無事',c1.z=='disc'&&c2.z!='disc',[c1.z,c2.z]);
  e.act=e.acts[0];aimSet();const n0=!!e.aimN,s2=snap(),d=Object.assign(mk('poke',9),{z:'deck'});Z.deck.push(d);const k=e.aim.length;move(d,'lane',0);const m=e.aim.length;restore(s2);ok('使うのを取り消すと、狙いも元に戻る',n0&&m==k+1&&e.aim.length==k&&!!e.aimN,[k,m,e.aim.length]);
  const f=go(3,'DS');ok('全カード破壊の敵は今まで通り',!f.acts.some(a=>(a.ops||[]).some(o=>o[0]=='smash'&&o[3])))}
 // オオヨイヤミガエリ
 {const e=go(2,'TR');e.wait=0;const a=n=>e.acts.find(x=>x.n==n);e.act=a('反響');render();ok('反響の予告に反動20',/反動20|反動 20/.test(eNext(e)),eNext(e));P.hp=maxHp();P.bl=0;const L=Z.lane.flat();await act('e');const R=Z.lane.flat().filter(c=>L.includes(c));ok('フィールドの全カードに反動20',R.length>=10&&R.every(c=>/反動/.test(fx(c))&&/20/.test(fx(c))),R.map(fx).slice(0,3));
  e.act=a('消耗');await act('e');const v=P.st.lv.fatigue;ok('消耗: 疲労Lv2を2ターン',v&&v.length==1&&v[0].L==2&&v[0].t==2,v)}
 // 出る敵
 {expStart();CRS.ex.L=2;const F=EXP.pick[2].areas;ok('2層: 前半にエルドラドーク、全域にロクロリア、後半にケチャラガー3体',F[0].includes('EV')&&!F[1].includes('EV')&&F.every(a=>a.includes('rokuro'))&&F[1].includes('B')&&EXP.cnt.B==3);go(1,'B');CRS.ex.L=1;let mx=0;for(let i=0;i<60;i++)mx=Math.max(mx,exEnc(()=>'B',1,'f',()=>0,1).filter(x=>x=='B').length);ok('1層のケチャラガーは増えていない',!EXP.pick[1]&&mx<=2,mx)}
 ok('機転は2枚',val(rsetN('wit'))==2);
 // ピリゼラ: 固定ダメージ
 {const e=go(1,'B');const use=async id=>{const c=mk(id,9);c.z='lane';c.col=0;Z.lane[0].unshift(c);const h=e.hp;await take(0,'u');return [h-e.hp,c]};addSt(P,'acUp',1);G.ri=0;P.st.xd=20;const [d,c]=await use('pilis');ok('固定30: 追加ダメージや増強で変わらない・持ち主なし',d==30&&c.o===null,[d,c.o]);const [d2]=await use('pilisP');ok('強化版は45',d2==45,d2);
  PARTY=[9,13,0,1];expStart();CRS.deck.push({id:'pilis',o:1});const t=saveText();loadText(t);ok('前のセーブの物も、持ち主なしになる',CRS.deck.filter(c=>c.id=='pilis').every(c=>c.o===null));go(1,'B');CRS.deck.push(mk('pilis',1));stOpen();stGo(2);const T1=document.getElementById('stPanel').textContent;ok('デッキ一覧の「その他」に出る',/その他/.test(T1)&&/ピリゼラ/.test(T1)&&!/undefined|NaN/.test(T1));stGo(3);const T2=document.getElementById('stPanel').textContent;ok('カード説明にも出る',/ピリゼラ/.test(T2)&&!/undefined|NaN|null/.test(T2));stOpen()}
 // 状況のマップ
 {go(2,'BR');Object.assign(CRS.ex,{M:genMapEs(2)});exEnter(0);const p=JSON.stringify([CRS.ex.f,CRS.ex.i,CRS.ex.path]);FIGHT.t={n:'t',es:['BR']};CRS.ex.t='b';init('t');render();const r0=JSON.stringify(Z.deck.map(c=>c.uid));stOpen();ok('戦闘中の状況に「マップ」',q('#stPanel [role=tab],#stPanel button').some(b=>/マップ/.test(b.textContent)));stGo(4);const N=CRS.ex.M.flat().length,nd=q('#stPanel .nd');ok('全スポットが並ぶ・今の所に印',nd.length==N&&q('#stPanel .nd.cur').length==1,[nd.length,N]);nd[nd.length-1].click();ok('押すと中身が出て、進まない',/層ボス/.test(document.getElementById('smI').textContent)&&SCR=='battle'&&JSON.stringify([CRS.ex.f,CRS.ex.i,CRS.ex.path])==p,document.getElementById('smI').textContent);
  {const v=document.querySelector('.smV'),x0=v.scrollLeft=9,y0=v.scrollTop=20,R=v.getBoundingClientRect(),pe=(t,x,y)=>v.dispatchEvent(new PointerEvent(t,{bubbles:true,pointerId:5,clientX:R.x+x,clientY:R.y+y}));pe('pointerdown',90,90);pe('pointermove',70,70);pe('pointermove',50,50);pe('pointerup',50,50);ok('なぞると地図が動く',v.scrollLeft>x0||v.scrollTop>y0,[v.scrollLeft,v.scrollTop])}
  let bad=0;CRS.ex.M.forEach((L,f)=>L.forEach((n,i)=>{smSel(f,i);if(/undefined|NaN|null/.test(document.getElementById('smI').textContent))bad++;if(n.es&&!spotVis(2,f,i,n.t)&&document.querySelector('#smI .smE'))bad++}));ok('どのスポットも文が出る・見えない敵は出さない',!bad,bad);ok('山札は変わらない',JSON.stringify(Z.deck.map(c=>c.uid))==r0);stOpen();home();init('t');render();ok('遠征でない時は「マップ」なし',!smOk());stOpen();ok('マップを開いたまま遠征が終わっても、状態に戻る',STAB==0||smOk(),STAB);stOpen()}
 // 持ち主で選ぶ
 {const cn=(id,o)=>CRS.deck.filter(c=>c.id==id&&c.o==o).length;PARTY=[9,13,0,1];expStart();CRS.ex.t='rest';restUI(1);const L=upCards(),i=L.findIndex(x=>x.c.id=='poke'&&x.c.o==0),k=L[i].x.k,a=cn('poke',0);restPick(i);document.querySelectorAll('#ovUp .wb button')[1].click();ok('強化: 選んだ持ち主のカードだけ('+k+'枚)',cn('pokeP',0)==Math.min(k,a)&&cn('poke',0)==a-Math.min(k,a)&&[9,13,1].every(o=>!cn('pokeP',o)),CRS.deck.map(c=>c.id+c.o));
  expStart();CRS.ex.t='rest';restUI(1);const M=upCards(),j=M.findIndex(x=>x.c.id=='poke'&&x.k==1);if(j>=0){const o=M[j].c.o;restPick(j);const t=document.getElementById('ovUp').textContent;document.querySelectorAll('#ovUp .wb button')[1].click();ok('1枚しか無い時は、残りをほかの持ち主から(合計は今まで通り2枚)',cn('pokeP',o)==1&&CRS.deck.filter(c=>c.id=='pokeP').length==2&&/1枚・/.test(t),t)}
  expStart();CRS.ex.t='shop';nextStage();CRS.coin=99;CRS.shop.rmv=1;shopUI();const D=dkKinds(),r=D.findIndex(x=>x.c.id=='dfS'&&x.c.o==1),n0=[9,13,0,1].map(o=>cn('dfS',o));rmPick(r);ok('除去の窓に持ち主の名前',document.getElementById('ovRm').textContent.includes('('+CH[1].n+')'));document.querySelectorAll('#ovRm .wb button')[1].click();const n1=[9,13,0,1].map(o=>cn('dfS',o));ok('除去: 選んだ持ち主の1枚だけ',n1.join()==[n0[0],n0[1],n0[2],n0[3]-1].join(),[n0,n1]);
  expStart();CRS.ex.t='b';FIGHT.t={n:'t',es:['B']};init('t');G.es[0].dead=1;G.over='勝利!';G.rew=null;G.sct=[];G.rew2=[{t:'up',id:'dfS',k:1},{t:'fr',k:'hp'}];render();pickRew2(0);ok('報酬の強化: 持ち主を選ぶ窓',!!document.getElementById('ovOwn')&&q('#ovOwn .dg .c').length==4&&!!G.rew2);document.querySelector('#ovOwn .wb button').click();ok('やめると、選ぶ前に戻る',!!G.rew2&&!CRS.deck.some(c=>c.id=='dfSP'));pickRew2(0);const w=dkKinds().filter(x=>x.c.id=='dfS')[2].c.o;q('#ovOwn .dg .c')[2].click();document.querySelectorAll('#ovUp .wb button')[1].click();ok('選んだ持ち主が強化され、先へ進む',cn('dfSP',w)==1&&CRS.deck.filter(c=>c.id=='dfSP').length==1&&!G.rew2,CRS.deck.map(c=>c.id+c.o));
  expStart();CRS.ex.t='shop';nextStage();CRS.coin=99;CRS.shop=[{t:'up',id:'poke',k:1,price:10}];buyShop(0);ok('店の強化: 選ぶまで養貨は減らない',CRS.coin==99&&!CRS.shop[0].sold&&!!document.getElementById('ovOwn'));q('#ovOwn .dg .c')[0].click();document.querySelectorAll('#ovUp .wb button')[1].click();ok('店の強化: 買うと養貨が減って強化される',CRS.coin==89&&!!CRS.shop[0].sold&&CRS.deck.filter(c=>c.id=='pokeP').length==1,[CRS.coin,CRS.shop])}
 return out}],
['開発者モードの図鑑(12-28)',async()=>{const out=[];const ok=(n,c,x)=>out.push((c?'OK  ':'NG  ')+n+(x!==undefined&&!c?' → '+JSON.stringify(x):''));if(typeof zukan=='undefined')return ['OK  (本体だけの確認)'];
 const app=()=>document.getElementById('app');G=null;dev();ok('開発者モードに「図鑑」のボタン',/zukan\(\)/.test(app().innerHTML));zukan();
 const want={enemy:Object.keys(ENEMY).filter(k=>k!='party'),ally:SPECIES.map((s,i)=>i),nr:NR.filter(r=>!r.tut).map(r=>r.id),card:Object.keys(T).filter(k=>!T[k].upOf&&T[k].ops||T[k].k=='jk')};
 for(const k in want){ZQ[k]={q:'',f:{},y:0};zukan(k);const R=zkRows(),bad=R.filter(x=>/undefined|NaN|\[object|\[\d\]|null/.test([x.n,x.sub,...x.l.flat()].join(' '))||x.l.some(q=>!q[0]||q[1]===''));ok(ZK[k].n+': 全部のっている('+R.length+')',R.length==want[k].length&&want[k].every(i=>R.some(x=>x.id==i)));ok(ZK[k].n+': 欠けた文が無い',!bad.length,bad.map(x=>x.id+JSON.stringify(x.l)).slice(0,3));ok(ZK[k].n+': 画面に全部並ぶ',app().querySelectorAll('.zkR').length==R.length);
  const b=ZK[k].f.flatMap(([g],i)=>[...new Set(R.flatMap(x=>x.g[g]||[]))].map(v=>[g,i,v])).filter(([g,i,v])=>{zkTg(i,v);const L=zkHit(),r=L.length==R.filter(x=>(x.g[g]||[]).includes(v)).length&&L.length>0&&app().querySelectorAll('.zkR').length==L.length;zkTg(i,v);return !r});ok(ZK[k].n+': 絞り込みが全部働く',!b.length,b)}
 zukan('nr');zkSea('理力');ok('検索: ナチュリファクト「理力」で理術の物が出る',['hoshi','dango','tenkyu'].every(i=>zkHit().some(x=>x.id==i)),zkHit().map(x=>x.id));zkClr();
 zukan('card');zkSea('はろう');ok('検索: ひらがなでも見つかる',zkHit().some(x=>x.id=='hallo'),zkHit().map(x=>x.id));zkClr();zkTg(0,'エルドラドーク');zkTg(3,'使う');ok('絞り込みは重ねられる',zkHit().length>5&&zkHit().every(x=>T[x.id].ri),zkHit().map(x=>x.id));zkClr();zkSea('');home();
 return out}],
['瘴気(12-28)',async()=>{const out=[];const ok=(n,c,x)=>out.push((c?'OK  ':'NG  ')+n+(x!==undefined&&!c?' → '+JSON.stringify(x):''));if(!T.dokuz)return ['OK  (本体だけの確認)'];
 FX.speed=Object.keys(FX.sc).find(k=>!FX.sc[k])||FX.speed;let TI=0;tpEnemy=async()=>alive()[TI];
 const bt=(es,pt=[7,13,2,3])=>{PARTY=[...pt];expStart();CRS.ex.t='b';FIGHT.t={n:'t',es};init('t');G.en=40;TI=0;G.es.forEach(e=>e.hp=e.mhp=900)},E=()=>G.es,S=()=>E().map(shoN);
 const use=async(id,o=13)=>{const c=mk(id,o);c.z='lane';c.col=0;Z.lane[0].unshift(c);G.msg='';await take(0,'u');return c},end=async()=>{E().forEach(e=>{eviews(e).forEach(v=>v.sk=1)});await endTurn()};
 const SH=Object.keys(T).filter(id=>isLab(T[id],'瘴気')&&!T[id].upOf);
 ok('瘴気カードは15種。どれも3体(ネムリダケ・ドクガヨウ・ランタノクラーゲン)に出る',SH.length==15&&SH.every(id=>SPECIES.map((s,i)=>i).filter(i=>appear(id,i)).join()=='7,12,13'),SH);
 {const f=n=>{const a=[n];while(n>0&&a.length<6){n-=shoDec(n);a.push(n)}return a.join()};ok('減り方: 100→90→81→73、5→4→3',f(100).startsWith('100,90,81,73')&&f(5)=='5,4,3,2,1,0'&&f(10)=='10,9,8,7,6,5',[f(100),f(5)])}
 bt(['B','B']);{const e=E()[0];e.st.sho=20;e.bl=50;e.st.wall=[{n:9,t:9}];lvAdd(e,'ddown',5,9);const p=e.hp;ok('次のダメージの見込み',shoNext(e)==20);await end();ok('敵ターンの始めに、数と同じダメージ(バリア・障壁・増減は関係ない)→10%減る',p-e.hp==20&&shoN(e)==18&&E()[1].hp==900,[p-e.hp,shoN(e)])}
 bt(['B']);{const e=E()[0];e.st.sho=1;await end();ok('0になると消える',!('sho' in e.st)&&e.hp==899)}
 bt(['B','B']);{E()[0].hp=5;E()[0].st.sho=9;E()[0].act=E()[0].acts[0];const h=P.hp;E()[1].act={n:'',ops:[]};await endTurn();ok('瘴気で倒れた敵は行動しない',E()[0].dead&&P.hp==h,[h,P.hp])}
 bt(['B']);{E()[0].hp=5;E()[0].st.sho=9;const t=G.turn;await endTurn();ok('瘴気で全員倒すと、次のターンは始まらない',G.turn==t&&!foes().length)}
 bt(['B','B']);{TI=1;await use('dokuz');const v=pow(V(statv(13,'atk')),V(45));ok('毒づく: 選んだ敵に',S().join()=='0,'+v,S());lvAdd(P,'up',5,2);ok('増強では変わらない',shoV(mk('dokuz',13),45)==v);await use('dokuz');ok('重ねると足し算',S()[1]==v*2);TI=0;await use('kasuri');ok('かすり傷: ダメージと瘴気',E()[0].hp<900&&S()[0]==pow(V(statv(13,'atk')),V(25)))}
 bt(['B','B']);{await use('maki');const v=pow(V(statv(13,'atk')),V(25));ok('まき散らし: 4回',S()[0]+S()[1]==v*4,S());await use('yodomi');ok('よどんだ空気: 全体',E().every(e=>lvTop(e,'down')==2)&&S()[0]+S()[1]>v*4)}
 bt(['B']);{let c=await use('buri');ok('ぶり返し: 瘴気が無い敵には使えない',c.z=='lane'&&G.en==40&&/瘴気/.test(G.msg),G.msg);E()[0].st.sho=3;c=await use('buri');ok('ぶり返し: 付いていれば使える',c.z=='disc'&&S()[0]==3+pow(V(statv(13,'atk')),V(70)));E()[0].st.sho=12;await use('akka');ok('悪化: 2倍・使い捨て',S()[0]==24&&Z.gone.some(c=>c.id=='akka'));await use('akkaP');ok('悪化＋: 3倍',S()[0]==72);const h=E()[0].hp;E()[0].bl=30;await use('hito');ok('ひと思いに: 3倍ダメージで取り除く',h-E()[0].hp==216&&!S()[0],[h-E()[0].hp])}
 bt(['B','B']);{E()[0].st.sho=10;E()[1].st.sho=6;await use('kemuri');ok('煙に巻く: 合計と同じバリア',P.bl==16,P.bl);const c=mk('shio',13);PWN.sho(c,E()[0]);await use('shio');ok('傷口に塩: 瘴気の数で強くなる',900-E()[0].hp==pow(V(statv(13,'atk')),V(120+80)),900-E()[0].hp)}
 // パッシブ
 bt(['B','B']);{await use('jime');ok('じめじめ: 使ったターンには付かない',!S()[0]);await end();const v=pow(V(statv(13,'atk')),V(20));ok('じめじめ: ターン開始時に全体',S().every(n=>n==v),S())}
 bt(['B','B']);{await use('okimi');E()[0].st.sho=9;recv(E()[0],9999);ok('置き土産: 倒れると残りに移る',S()[1]==9,S())}
 bt(['B']);{await use('shimi');const v=pow(V(statv(13,'atk')),V(10));await use('rend');ok('しみ込む: 1回ごと',S()[0]==v*2,S());E()[0].bl=500;await use('poke');ok('しみ込む: バリアで防がれたら付かない',S()[0]==v*2)}
 bt(['B','B']);{await use('moya');await use('mawari');E().forEach(e=>e.st.sho=20);ok('回りが早い: 見込みも2回分',shoNext(E()[0])==38);const h=E()[0].hp,b=P.bl;shoTick();ok('回りが早い: 2回はたらく',h-E()[0].hp==38&&S()[0]==17,[h-E()[0].hp,S()]);ok('もやがかり: 減るたび(2体×2回)',P.bl-b==4*pBl({o:13,pw:40}),P.bl-b)}
 // ほかのカード・特性
 bt(['B','B']);{E()[0].st.sho=8;lvAdd(E()[0],'down',1,2);ok('追い打ち: 瘴気もデバフ1種',PWN.bad(null,E()[0])==2);await use('rentai');ok('連帯責任: 瘴気も移る',S()[1]==8&&lvTop(E()[1],'down')==1,S())}
 bt(['B'],[12,1,2,3]);{const h=E()[0].hp;await use('dokuz',12);ok('鱗粉: 瘴気を付けた時もダメージ',h-E()[0].hp==pasHit(12,val(CTR.rinpun.v)),h-E()[0].hp)}
 bt(['B']);{E()[0].st.sho=24;render();const f=document.querySelector('.foe');ok('敵の状態と、HPバーの見込みに出る',/24/.test(f.querySelector('.fs').textContent)&&!!f.querySelector('.hpb u'),f.querySelector('.fs').textContent);foeSheet(String(E()[0].uid));ok('敵の板に説明',/瘴気 24/.test(document.getElementById('sht').textContent)&&/10%減る/.test(document.getElementById('sht').textContent));shClose()}
 // 全部の文
 {const bad=[];[...SH,...Object.keys(T).filter(id=>isLab(T[id],'理術'))].flatMap(id=>[id,T[id].up]).filter(Boolean).forEach(id=>{const c=mk(id,13),h=fx(c)+cdHtml(c,true)+cdL(c)+withP(()=>fxHome(c));if(/undefined|NaN|\{|\}|仕様未定/.test(h.replace(/style="[^"]*"/g,'')))bad.push(id)});ok('全部のカードの文に抜けがない',!bad.length,bad)}
 // 名前
 {const bad=[];const W=/大技デッキ|休憩所|ジェム|スカウト|日課|クラゲランタン|(^|[^E])XP|NP/;[()=>home(),()=>team(),()=>growHome(),()=>charaUI(13),()=>gachaStart(),()=>dev(),()=>dexUI('ally'),()=>expStart(),()=>{expStart();CRS.ex.t='rest';restUI()}].forEach((f,i)=>{G=null;CRS=null;f();const m=W.exec(document.getElementById('app').textContent);if(m)bad.push([i,m[0]])});ok('古い名前が画面に残っていない',!bad.length&&document.title=='Exdustry',bad)}
 {G=null;CRS=null;home();const t=saveText().replace(/ランタノクラーゲン/g,'クラゲランタン');ok('前の名前のセーブは、新しい名前で読む',loadText(t)&&UNITS[13].n=='ランタノクラーゲン')}
 return out}],
/* ===== おまかせ版(index4.html)の確認 ここから。ほかの版では何もしない ===== */
['おまかせ版の味方1',async()=>{const out=[];const ok=(n,c,x)=>out.push((c?'OK  ':'NG  ')+n+(x!==undefined&&!c?' → '+JSON.stringify(x):''));if(!T.houshi)return ['OK  (おまかせ版だけの確認)'];
 FX.speed=Object.keys(FX.sc).find(k=>!FX.sc[k])||FX.speed;
 const nu=x=>x&&typeof x=='object'&&'b' in x?val(x):x,W=id=>nu(T[id].pw[0]),AR=(id,k,i)=>{const f=a=>{for(const q of a)if(Array.isArray(q)){if(q[0]==k)return q;const r=f(q);if(r)return r}return null};return nu(f(T[id].ops)[i])};   // 数値は表から読む(調整しても、テストはそのままで通る)
 const bt=(es,pt=[7,8,9,10],nrs=[])=>{PARTY=[...pt];expStart();CRS.ex.t='b';nrs.forEach(id=>nrGet(id,'テスト'));FIGHT.t={n:'t',es};init('t')},E=()=>G.es,use=async(id,o,e)=>{const c=typeof id=='string'?mk(id,o):id;c._u=0;if(e)PRE=e;const r=await useCard(c);PRE=null;return [r,c]};
 window.tpCard=async(m,a,c)=>a.length?0:null;window.tpEnemy=async()=>alive()[0];window.choose=async(m,o)=>o[0]&&o[0].v;window.tpMulti=async(m,a,n)=>Array.from({length:Math.min(n,a.length)},(_,i)=>i);
 const row=(...ids)=>ids.forEach((q,l)=>{const [id,o]=Array.isArray(q)?q:[q,7],c=mk(id,o);c.z='lane';c.col=l;Z.lane[l][0]=c});   // 1段目を決めたカードにする
 // 味方の数・個体値・はじめから編成できる
 ok('おまかせ版の味方8体が、最初から仲間にいる',SPECIES.filter(s=>s.ini).length==8&&[7,8,9,10,11,12,13,14].every(i=>CH[i]&&UNITS[i].sp==i));
 ok('おまかせ版の味方の個体値は、最初の4体と同じ',[7,8,9,10,11,12,13,14].every(i=>UNITS[i].star===UNITS[0].star&&JSON.stringify(UNITS[i].iv||0)==JSON.stringify(UNITS[0].iv||0)),[UNITS[0],UNITS[7]]);
 {const bad=[];[7,8,9,10,11,12,13,14].forEach(i=>{const s=SPECIES[i],n=s.cards.reduce((a,[,k])=>a+val(k),0),nw=s.plus.filter(id=>!s.cards.some(([c])=>c==id));if(n!=10)bad.push(s.n+'枚'+n);if(s.plus.length!=13||s.plus.some(id=>!T[id]))bad.push(s.n+' plus');if(!ASK[i]||!T[ASK[i].card])bad.push(s.n+' skill');if(s.plus.filter(id=>appear(id,i)).length!=13)bad.push(s.n+' appear')});ok('8体とも 初期デッキ10枚・報酬に出るカード13種・アクティブスキルあり',!bad.length,bad)}
 {G=null;CRS=null;const bad=[],tx=()=>document.getElementById('app').textContent;[7,8,9,10,11,12,13,14].forEach(i=>{CHI=i;charaUI(i);if(!SPECIES[i].tx||!tx().includes(SPECIES[i].tx))bad.push(i)});CHI=0;charaUI(0);const o=!document.querySelector('.chD');CHI=-1;PARTY=[0,1,2,3];team();charaTap(9);ok('どんな味方かの1行が、詳細と入れ替えの案内に出る(最初の4体には出ない)',!bad.length&&o&&tx().includes(SPECIES[9].tx),[bad,o]);SWAP=-1}
 // カビバラ: カビ
 bt(['B','B']);{const c=mk('houshi',7),k=kabiV(c,AR('houshi','kabi',1));await use(c);ok('胞子まき: 敵全体にカビ',E().every(e=>kabiN(e)==k)&&k>=1,[k,E().map(kabiN)]);
  E()[0].bl=50;const h=E().map(e=>e.hp);kabiTick();ok('カビ: 数と同じダメージ・バリア無視・数+1',E().every((e,i)=>h[i]-e.hp==k&&kabiN(e)==k+1)&&E()[0].bl==50,[k,h,E().map(e=>[e.hp,kabiN(e)])]);
  ok('カビ: 状態の一覧に出る',stTxts(E()[0],true).includes('カビ'+(k+1)));
  E()[0].st.kabi=10;await use('baiyou',7,E()[0]);ok('培養: 選んだ敵のカビ2倍',kabiN(E()[0])==20&&kabiN(E()[1])==k+1,E().map(kabiN));
  E()[1].st.kabi=0;const r=(await use('baiyou',7,E()[1]))[0];ok('培養: カビが無い敵には使えない(取り消し)',r===0);
  const h2=E()[0].hp;await use('kabitori',7,E()[0]);ok('カビ取り: 全部取り除いて3倍ダメージ',h2-E()[0].hp==60&&!kabiN(E()[0]),[h2-E()[0].hp])}
 bt(['B','B']);{E().forEach(e=>e.st.kabi=8);P.bl=0;const c=mk('mofu',7);await use(c);const w=pow(V(statv(7,'def')),V(W('mofu')),val(CFG.bmul)*barBox(P));ok('カビ毛布: バリア+カビの合計の50%',P.bl==w+8,[P.bl,w]);
  const h=E().map(e=>e.hp);await use('hakkou',7);ok('発酵: カビが今すぐ1回はたらく',E().every((e,i)=>h[i]-e.hp==8&&kabiN(e)==9));
  await use('kinshi',7);recv(E()[0],9999);ok('菌糸の輪: 倒れた敵のカビが残りの敵へ',kabiN(E()[1])==18,kabiN(E()[1]))}
 bt(['B','B']);{await use('shikke',7);const k=kabiV({o:7},AR('shikke','pass',2));emit('turnStart');ok('じめじめ: 自ターン開始時に敵全体へカビ',E().every(e=>kabiN(e)==k),[k,E().map(kabiN)]);
  E().forEach(e=>{e.st={};e.st.kabi=6});const h=E().map(e=>e.hp),t=G.turn;await endTurn();ok('カビ: ターン終了のあと、敵が動く前にはたらく',G.turn==t+1&&E().every((e,i)=>h[i]-e.hp==6),[h,E().map(e=>e.hp),G.turn])}
 bt(['B','B']);{E().forEach(e=>{e.hp=5;e.st.kabi=9});const hp=P.hp;busy=false;A('e');for(let i=0;i<400&&busy;i++)await new Promise(r=>setTimeout(r,5));ok('カビ: 全員倒れたら、敵は動かずに勝ち',!foes().length&&P.hp>=hp&&!!(G.over||G.rew),[P.hp,hp,G.over])}
 bt(['B']);{const c=mk('mankai',7);await use(c);ok('満開: 全体カビ100%→2倍',kabiN(E()[0])==kabiV(c,AR('mankai','kabi',1))*2,kabiN(E()[0]))}
 bt(['fSora','fRiku','fUmi','fKaze']);{const e=E()[0];['down','ddown','bdown'].forEach(k=>lvAdd(e,k,2,2));kabiAdd(e,3);P.st.xd=6;lvAdd(P,'up',2,2);lvAdd(P,'down',1,2);P.st.ret=[26];G.dFix=2;G.dsum=45;P.st.hold=3;render();const o=document.querySelector('.foe[data-uid="'+e.uid+'"] .fsi'),c=[...o.children].filter(x=>x.title),m=o.querySelector('.mo'),h=document.querySelector('.hd .chs'),hm=h.querySelector('.mo');ok('状態の札: 敵はカビが先・入り切らない分は「+数」で出る(自分も同じ)',c[0].title=='カビ3'&&!!m&&/^\+[1-9]$/.test(m.textContent)&&!!hm&&hm.offsetTop<h.clientHeight-3,[c.map(x=>x.title),m&&m.textContent,hm&&hm.textContent])}
 // シロアリ: バリア
 bt(['B','B']);{P.bl=0;await use('ishizumi',8);const b=P.bl;start();const b1=P.bl;start();ok('石積み: 次のターンだけバリアが消えない',b>0&&b1==b&&P.bl==0,[b,b1,P.bl])}
 bt(['B','B']);{P.bl=60;const c=mk('ishiotoshi',8),h=E().map(e=>e.hp),d=rd(60*nu(T.ishiotoshi.blm)*mulBox(P,null));await use(c);ok('石落とし: 敵全体にバリアの一部',E().every((e,i)=>h[i]-e.hp==d)&&P.bl==60,[d,E().map((e,i)=>h[i]-e.hp)]);
  const h0=E()[0].hp;await use('joumon',8,E()[0]);ok('城門突破: バリアの130%を与えて、バリアを全部失う',h0-E()[0].hp==rd(60*nu(T.joumon.blm)*mulBox(P,null))&&P.bl==0,[h0-E()[0].hp,P.bl]);
  P.bl=40;await use('zouchiku',8);ok('増築: バリア1.5倍',P.bl==60,P.bl)}
 bt(['B','B']);{P.bl=0;await use('kabedon',8,E()[0]);ok('壁ドン: バリアが無ければ弱化なし',!lvTop(E()[0],'down'));P.bl=5;await use('kabedon',8,E()[1]);ok('壁ドン: バリアがあればLv2弱化',lvTop(E()[1],'down')==2)}
 bt(['B']);{P.bl=0;await use('mizubori',8);emit('turnEnd');const w=pow(V(statv(8,'def')),V(AR('mizubori','pass',2)),val(CFG.bmul)*barBox(P));ok('水堀: ターン終了時にバリア',P.bl==w,[P.bl,w]);await use('tenshu',8);start();start();ok('天守閣: ずっとバリアが消えない',P.bl==w,[P.bl,w])}
 bt(['B','B']);{await use('heitai',8);const h=E().reduce((a,e)=>a+e.hp,0),d=pow(V(statv(8,'atk')),V(AR('heitai','pass',2)),mulBox(P,null));gain(P,10);ok('兵隊アリ: バリアを得るたびランダムな敵にダメージ',h-E().reduce((a,e)=>a+e.hp,0)==d,[d])}
 bt(['B']);{P.bl=0;await use('roujou',8);ok('籠城の構え: バリアを得て、このターンはオフェンスを使えない',P.bl==pow(V(statv(8,'def')),V(W('roujou')),val(CFG.bmul)*barBox(P))&&!canUse(mk('poke',8))&&canUse(mk('dfS',8)),[P.bl]);start();ok('籠城の構え: 次のターンは使える',canUse(mk('poke',8)))}
 bt(['B']);{const c=mk('roujou',8);const a=canUse(c);await use('poke',8);ok('籠城の構え: オフェンスを使ったターンは使えない',a&&!canUse(c))}
 bt(['B']);{const d=LVL().flat().filter(c=>c.cat=='ディフェンス'),k=d.map(c=>cost('take',c));await use('joou',8);ok('女王の号令: 場のディフェンス全部のコスト-1',d.length>0&&d.every((c,i)=>cost('take',c)==Math.max(0,k[i]-1))&&LVL().flat().filter(c=>c.cat!='ディフェンス').every(c=>!c.en.includes('costDn1')),[k,d.map(c=>cost('take',c))]);
  P.bl=0;await use('chikujou',8);const w=pow(V(statv(8,'def')),V(W('chikujou')),val(CFG.bmul)*barBox(P))*2,b=P.bl;start();start();start();const b3=P.bl;start();ok('築城: バリア→2倍→3ターン消えない',b==w&&b3==w&&P.bl==0,[b,w,b3,P.bl])}
 return out}],
['おまかせ版の味方2',async()=>{const out=[];const ok=(n,c,x)=>out.push((c?'OK  ':'NG  ')+n+(x!==undefined&&!c?' → '+JSON.stringify(x):''));if(!T.houshi)return ['OK  (おまかせ版だけの確認)'];
 FX.speed=Object.keys(FX.sc).find(k=>!FX.sc[k])||FX.speed;
 const nu=x=>x&&typeof x=='object'&&'b' in x?val(x):x,W=id=>nu(T[id].pw[0]),AR=(id,k,i)=>{const f=a=>{for(const q of a)if(Array.isArray(q)){if(q[0]==k)return q;const r=f(q);if(r)return r}return null};return nu(f(T[id].ops)[i])};   // 数値は表から読む(調整しても、テストはそのままで通る)
 const bt=(es,pt=[9,10,11,12],nrs=[])=>{PARTY=[...pt];expStart();CRS.ex.t='b';nrs.forEach(id=>nrGet(id,'テスト'));FIGHT.t={n:'t',es};init('t')},E=()=>G.es,use=async(id,o,e)=>{const c=typeof id=='string'?mk(id,o):id;c._u=0;if(e)PRE=e;const r=await useCard(c);PRE=null;return [r,c]};
 window.tpCard=async(m,a,c)=>a.length?0:null;window.tpEnemy=async()=>alive()[0];window.choose=async(m,o)=>o[0]&&o[0].v;window.tpMulti=async(m,a,n)=>Array.from({length:Math.min(n,a.length)},(_,i)=>i);
 const put=(l,id,o)=>{const c=mk(id,o);c.z='lane';c.col=l;Z.lane[l][0]=c;return c},row=(...a)=>a.map((q,l)=>put(l,q[0],q[1])),D=(o,p,k='atk')=>k=='atk'?pow(V(statv(o,'atk')),V(p),mulBox(P,null)):pow(V(statv(o,'def')),V(p),val(CFG.bmul)*barBox(P)),hpS=()=>E().reduce((a,e)=>a+e.hp,0);
 // タンバリス: 何枚目か
 bt(['B','B']);{let h=hpS();await use('tamb',9,E()[0]);const a=h-hpS();h=hpS();await use('tamb',9,E()[0]);const b=h-hpS();ok('タンタンバリン: 1枚目(表拍)は1回、2枚目(裏拍)は2回',a==D(9,W('tamb'))&&b==2*D(9,W('tamb')),[a,b,D(9,W('tamb'))])}
 bt(['B','B']);{const e0=G.en;await use('urahaku',9,E()[0]);const a=G.en-e0;await use('urahaku',9,E()[0]);ok('裏打ち: 裏拍ならスタミナ1',a==0&&G.en-e0==1,[a,G.en-e0]);P.bl=0;await use('omote',9);const b=P.bl;P.bl=0;await use('omote',9);ok('表拍子: 表拍ならバリア2回',b==2*D(9,W('omote'),'def')&&P.bl==D(9,W('omote'),'def'),[b,P.bl])}
 bt(['B','B']);{G.tc={オフェンス:3};let h=hpS();await use('tremolo',9);ok('トレモロ: 使った枚数と同じ回数(3枚使ったあとの4枚目で4回)',h-hpS()==4*D(9,W('tremolo')),[h-hpS(),D(9,W('tremolo'))]);
  G.tc={};h=hpS();await use('solo',9,E()[0]);const a=h-hpS();h=hpS();await use('solo',9,E()[0]);const b=h-hpS();ok('ソロパート: 1枚目だけ強い',a==D(9,AR('solo','pwBy',2)+AR('solo','pwBy',3))&&b==D(9,AR('solo','pwBy',2)),[a,b])}
 bt(['B','B']);{G.tc={オフェンス:2,ディフェンス:2};let h=E().map(e=>e.hp);await use('finale',9);ok('グランドフィナーレ: 使った枚数で上がる',E().every((e,i)=>h[i]-e.hp==D(9,AR('finale','pwBy',2)+AR('finale','pwBy',3)*4)),[E().map((e,i)=>h[i]-e.hp)]);G.tc={アビリティ:3};P.bl=0;await use('rkeep',9);ok('リズムキープ: 使った枚数でバリアが増える',P.bl==D(9,AR('rkeep','pwBy',2)+AR('rkeep','pwBy',3)*3,'def'),[P.bl])}
 bt(['B','B']);{ok('アンコール: 何も使っていない時は使えない',!canUse(mk('encore',9)));await use('poke',9,E()[0]);const h=E()[0].hp;PRE=E()[0];await useCard(mk('encore',9));ok('アンコール: 直前のカードをもう1回(スタミナなし)',h-E()[0].hp==D(9,100),[h-E()[0].hp]);ok('アンコール: 2枚と数える(次は4枚目)',beatN()==4,beatN());start();ok('アンコール: 次のターンは、また使えない',!canUse(mk('encore',9)))}
 bt(['B','B']);{await use('tebyoushi',9);G.tc={};const h=E().map(e=>e.hp);for(let i=0;i<3;i++)await use('dfS',9);const a=E().every((e,i)=>e.hp==h[i]);await use('dfS',9);ok('手拍子: 4枚目で敵全体にダメージ',a&&E().every((e,i)=>h[i]-e.hp==D(9,AR('tebyoushi','pass',2))),[a,E().map((e,i)=>h[i]-e.hp)])}
 bt(['B']);{await use('hobukuro',9);G.en=9;const ids=[0,1,2].map(l=>put(l,'poke',9));for(const l of [0,1,2])await take(l,'h');ok('ほお袋: 3枚ストックできる',Z.hand.length==3&&handMax()==3&&ids.every(c=>Z.hand.includes(c)),Z.hand.length);G.en=9;put(3,'dfS',9);const r=G.msg;await take(3,'h');ok('ほお袋: 4枚目は入らない',Z.hand.length==3)}
 bt(['B']);{const cs=row(['dfS',9],['dfS',9],['dfS',9],['dfS',9],['dfS',9]);P.bl=0;await use('gassou',9);ok('大合奏: 1段目を左から全部使う',cs.every(c=>c.z=='disc')&&P.bl>=5*D(9,100,'def')-5,[cs.map(c=>c.z),P.bl])}
 // カラスクラップ: 妨害・取り除かれたカード
 bt(['B','B']);{const e0=G.en,d0=Z.disc.filter(c=>c.id=='junk').length;await use('hikari',10);ok('光り物集め: スタミナ2・捨て札に駄物2',G.en-e0==2&&Z.disc.filter(c=>c.id=='junk').length-d0==2);const h=E()[0].hp;await use('nagetsu',10,E()[0]);ok('スクラップ投げ: 妨害の枚数で上がる',h-E()[0].hp==D(10,AR('nagetsu','pwBy',2)+2*AR('nagetsu','pwBy',3)),[h-E()[0].hp,D(10,AR('nagetsu','pwBy',2)+2*AR('nagetsu','pwBy',3))])}
 bt(['B','B']);{row(['junk',null],['junk',null],['dfS',10]);P.bl=0;await use('gyouzui',10);ok('カラスの行水: バリア+場の妨害を消す',P.bl==D(10,W('gyouzui'),'def')&&!LVL().flat().some(c=>c.id=='junk'),[P.bl]);await use('gomiya',10);P.bl=0;const c=put(0,'junk',null);G.en=9;await use(put(1,'baiyou',7),7,E()[0]);const g0=Z.gone.length;P.bl=0;await OPS.purge({},'妨害');ok('ゴミ屋敷: 取り除かれるたびバリア',Z.gone.length==g0+1&&P.bl==D(10,AR('gomiya','pass',2),'def'),[Z.gone.length-g0,P.bl])}
 bt(['B','B']);{await use('gomiya',10);P.bl=0;const c=put(0,'tetsu',10);G.en=9;PRE=E()[0];await take(0,'u');ok('ゴミ屋敷: 消滅カードを使った時も1回だけ',c.z=='gone'&&P.bl==D(10,AR('gomiya','pass',2),'def'),[c.z,P.bl]);const c2=put(1,'baiyou',7);E()[0].st={};PRE=E()[0];P.bl=0;await take(1,'u');ok('ゴミ屋敷: 使うのをやめた時は数えない',P.bl==0&&c2.z=='lane',[P.bl,c2.z])}
 bt(['B','B']);{const j=[put(0,'junk',null),put(1,'junk',null)],d0=Z.disc.filter(c=>c.id=='tetsu').length;await use('recycle',10);ok('リサイクル: 場の妨害が鉄くずに+捨て札に1枚',j.every(c=>c.id=='tetsu'&&c.cat=='オフェンス'&&Z.lane[c.col].includes(c))&&Z.disc.filter(c=>c.id=='tetsu').length==d0+1,j.map(c=>[c.id,c.cat]))}
 bt(['B','B']);{const k=CRS.coin||0;E()[0].hp=5;await use('kinmono',10,E()[0]);ok('金目の物: 倒すと養貨',(CRS.coin||0)-k==AR('kinmono','killCoin',1));await use('kinmono',10,E()[1]);ok('金目の物: 倒さなければ0',(CRS.coin||0)-k==AR('kinmono','killCoin',1))}
 bt(['B','B']);{for(let i=0;i<3;i++)move(mk('tetsu',10),'gone');const h=E().map(e=>e.hp);await use('fuhou',10);ok('不法投棄: 取り除かれた枚数で上がる',E().every((e,i)=>h[i]-e.hp==D(10,AR('fuhou','pwBy',2)+AR('fuhou','pwBy',3)*3)),[E().map((e,i)=>h[i]-e.hp)]);const g=Z.gone.find(c=>!isLab(c,'妨害'));await use('kakushi',10);ok('隠し場所: 取り除かれたカードが1段目に戻る',g.z=='lane'&&LVL()[g.col][0]===g,[g.z]);E()[0].hp=E()[0].mhp=900;const h0=E()[0].hp,n=Z.gone.length;await use('gomihou',10,E()[0]);ok('スクラップ砲: 取り除かれた枚数で上がる',h0-E()[0].hp==D(10,AR('gomihou','pwBy',2)+AR('gomihou','pwBy',3)*n),[h0-E()[0].hp,n])}
 bt(['B','B']);{const h=E()[0].hp,j=Z.disc.filter(c=>c.id=='junk').length;await use('kurocraw',10,E()[0]);ok('クロウ・クロー: 3回攻撃+駄物',h-E()[0].hp==3*D(10,W('kurocraw'))&&Z.disc.filter(c=>c.id=='junk').length==j+1);P.bl=0;await use('haizai',10);ok('廃材バリケード',P.bl==D(10,W('haizai'),'def'))}
 // ソロエビ: 並び
 bt(['B','B']);{const a=put(0,'poke',11),b=put(3,'dfS',11);window.tpMulti=async(m,A,n)=>[A.indexOf(a),A.indexOf(b)];row(['poke',11]);const a2=Z.lane[0][0];window.tpMulti=async(m,A,n)=>[A.indexOf(a2),A.indexOf(b)];await use('seiretsu',11);ok('整列: 2枚の場所が入れ替わる',Z.lane[3][0]===a2&&Z.lane[0][0]===b&&a2.col==3&&b.col==0,[a2.col,b.col]);
  row(['poke',11],['poke',11],['poke',11],['dfS',11],['dfS',11]);const A2=[Z.lane[0][0],Z.lane[1][0]];window.tpMulti=async(m,A,n)=>A2.map(c=>A.indexOf(c));const e0=G.en;await use('seiretsu',11);ok('整列: 1段目に同じ分類3枚でスタミナ1',G.en-e0==1,G.en-e0);window.tpMulti=async(m,a,n)=>Array.from({length:Math.min(n,a.length)},(_,i)=>i)}
 bt(['B','B']);{row(['poke',11],['hasami',11],['poke',11],['dfS',11],['dfS',11]);const h=E()[0].hp;G.en=9;PRE=E()[0];await take(1,'u');ok('はさみ撃ち: 左右のオフェンス2枚で2枚分',h-E()[0].hp==D(11,AR('hasami','pwBy',2)+2*AR('hasami','pwBy',3)),[h-E()[0].hp,D(11,AR('hasami','pwBy',2)+2*AR('hasami','pwBy',3))]);const c=put(0,'hasami',11);Z.lane[1][0]&&(Z.lane[1][0]=Object.assign(mk('dfS',11),{z:'lane',col:1}));const h1=E()[0].hp;PRE=E()[0];await take(0,'u');ok('はさみ撃ち: 端で、となりがオフェンスでなければそのまま',h1-E()[0].hp==D(11,AR('hasami','pwBy',2)),[h1-E()[0].hp])}
 bt(['B','B']);{row(['poke',11],['poke',11],['yokoichi',11],['poke',11],['dfS',11]);Z.lane[2][1]=Object.assign(mk('poke',11),{z:'lane',col:2});const h=E().map(e=>e.hp);G.en=9;const n=PWN.same1(Z.lane[2][0]);await take(2,'u');ok('横一文字: 取ったあとの1段目で一番多い分類(オフェンス4枚)',n==4&&E().every((e,i)=>h[i]-e.hp==D(11,AR('yokoichi','pwBy',2)+AR('yokoichi','pwBy',3)*4)),[n,E().map((e,i)=>h[i]-e.hp)])}
 bt(['B','B']);{row(['poke',11],['dfS',11],['focus',0],['gomoku',11],['dfS',11]);Z.lane[3][1]=Object.assign(mk('junk',null),{z:'lane',col:3});P.bl=0;const n=PWN.kinds(Z.lane[3][0]);G.en=9;await take(3,'u');ok('五目ちらし: 1段目の分類4種類',n==4&&P.bl==D(11,AR('gomoku','pwBy',2)+AR('gomoku','pwBy',3)*4,'def'),[n,P.bl])}
 bt(['B','B']);{G.en=99;P.bl=0;put(0,'sumikko',11);await take(0,'u');const a=P.bl;P.bl=0;put(2,'sumikko',11);await take(2,'u');ok('すみっこ好き: 端のレーンだけ強い',a==D(11,AR('sumikko','pwBy',2)+AR('sumikko','pwBy',3),'def')&&P.bl==D(11,AR('sumikko','pwBy',2),'def'),[a,P.bl]);let h=E()[0].hp;put(2,'mannaka',11);PRE=E()[0];await take(2,'u');const b=h-E()[0].hp;h=E()[0].hp;put(4,'mannaka',11);PRE=E()[0];await take(4,'u');ok('ど真ん中: 真ん中のレーンだけ強い',b==D(11,AR('mannaka','pwBy',2)+AR('mannaka','pwBy',3))&&h-E()[0].hp==D(11,AR('mannaka','pwBy',2)),[b,h-E()[0].hp]);
  P.bl=0;Z.hand.forEach(c=>move(c,'disc'));put(4,'sumikko',11);await take(4,'h');const hc=Z.hand[Z.hand.length-1];await take(0,'n');ok('すみっこ好き: ストックしても、前にいたレーンで決まる',PWN.edge(hc)==1&&lnOf(hc)==4,[lnOf(hc)])}
 bt(['B','B']);{lvAdd(P,'down',2,2);lvAdd(P,'ddown',2,2);lvAdd(P,'up',2,2);lvAdd(P,'fatigue',1,2);P.st.slow=2;await use('dappi',11);ok('脱皮: 悪い状態だけ全部消える',!lvTop(P,'down')&&!lvTop(P,'ddown')&&!lvTop(P,'fatigue')&&!P.st.slow&&lvTop(P,'up')==2,P.st)}
 bt(['B','B']);{await use('tairyo',11);row(['poke',11],['poke',11],['dfS',11],['focus',0],['dfS',11]);P.bl=0;const h=E().map(e=>e.hp);emit('turnEnd');ok('大漁旗: 残ったオフェンス2枚・ディフェンス2枚',E().every((e,i)=>h[i]-e.hp==2*D(11,AR('tairyo','pass',2)))&&P.bl==2*D(11,AR('tairyo','pass',2),'def'),[E().map((e,i)=>h[i]-e.hp),P.bl])}
 bt(['B','B']);{const r=LVL().map(L=>L[0]).filter(Boolean),n=Z.lane.flat().length;await use('souire',11);ok('総入れ替え: 1段目を全部捨てて、下が上がる',r.every(c=>c.z=='disc')&&LVL().every(L=>L[0]&&!r.includes(L[0])),[r.map(c=>c.z)])}
 bt(['B','B']);{row(['poke',11],['dfS',11],['poke',11],['dfS',11],['poke',11]);const o=[0,2,4].map(l=>Z.lane[l][0]),x=[1,3].map(l=>Z.lane[l][0]),h=hpS();E().forEach(e=>e.hp=e.mhp=500);const h1=hpS();window.tpEnemy=async()=>alive()[0];PLAYING=null;await use('funamori',11);ok('舟盛り: 1段目のオフェンスだけ全部使う',o.every(c=>c.z=='disc')&&x.every(c=>c.z=='lane')&&h1-hpS()==3*D(11,100),[o.map(c=>c.z),x.map(c=>c.z),h1-hpS()]);row(['dfS',11],['dfS',11],['dfS',11],['dfS',11],['dfS',11]);ok('舟盛り: 1段目にオフェンスが無いと使えない',!canUse(mk('funamori',11)))}
 bt(['B','B']);{await use('zenin',11);ok('全員整列！: 1段目が全部コスト0・2段目はそのまま',LVL().every(L=>!L[0]||cost('take',L[0])==0)&&LVL().some(L=>L[1]&&!L[1].en.includes('free0')));const c=Z.lane[0][0];move(c,'disc');ok('コスト0は、捨てると消える',!c.en.includes('free0'))}
 return out}],
['おまかせ版の味方3',async()=>{const out=[];const ok=(n,c,x)=>out.push((c?'OK  ':'NG  ')+n+(x!==undefined&&!c?' → '+JSON.stringify(x):''));if(!T.houshi)return ['OK  (おまかせ版だけの確認)'];
 FX.speed=Object.keys(FX.sc).find(k=>!FX.sc[k])||FX.speed;
 const nu=x=>x&&typeof x=='object'&&'b' in x?val(x):x,W=id=>nu(T[id].pw[0]),AR=(id,k,i)=>{const f=a=>{for(const q of a)if(Array.isArray(q)){if(q[0]==k)return q;const r=f(q);if(r)return r}return null};return nu(f(T[id].ops)[i])};   // 数値は表から読む(調整しても、テストはそのままで通る)
 const bt=(es,pt=[12,13,14,7],nrs=[])=>{PARTY=[...pt];expStart();CRS.ex.t='b';nrs.forEach(id=>nrGet(id,'テスト'));FIGHT.t={n:'t',es};init('t');E().forEach(e=>{e.hp=e.mhp=2000})},E=()=>G.es,use=async(id,o,e)=>{const c=typeof id=='string'?mk(id,o):id;c._u=0;if(e)PRE=e;const r=await useCard(c);PRE=null;return [r,c]};
 window.tpCard=async(m,a,c)=>a.length?0:null;window.tpEnemy=async()=>alive()[0];window.choose=async(m,o)=>o[0]&&o[0].v;window.tpMulti=async(m,a,n)=>Array.from({length:Math.min(n,a.length)},(_,i)=>i);
 const put=(l,id,o)=>{const c=mk(id,o);c.z='lane';c.col=l;Z.lane[l][0]=c;return c},row=(...a)=>a.map((q,l)=>put(l,q[0],q[1])),D=(o,p,k='atk')=>k=='atk'?pow(V(statv(o,'atk')),V(p),mulBox(P,null)):pow(V(statv(o,'def')),V(p),val(CFG.bmul)*barBox(P)),hpS=()=>E().reduce((a,e)=>a+e.hp,0);
 const act=(e,k)=>{e.act=k=='atk'?{id:'zz',n:'攻撃',pw:V(100),ops:[['hit','パーティ']]}:{id:'zy',n:'守り',pw:V(100),ops:[['block']]}};
 // ミキリギリス: 予告と反撃
 bt(['B','B']);{act(E()[0],'atk');act(E()[1],'blk');P.bl=0;await use('mikiri',12);ok('見切り: 攻撃する予定の敵の数でバリアが増える',PWN.plan()==1&&P.bl==D(12,AR('mikiri','pwBy',2)+AR('mikiri','pwBy',3),'def'),[PWN.plan(),P.bl]);
  let h=E()[0].hp,g=E()[1].hp;await use('suki',12,E()[0]);await use('suki',12,E()[1]);ok('隙あり！: 攻撃する予定がない敵に強い',h-E()[0].hp==D(12,AR('suki','pwBy',2))&&g-E()[1].hp==D(12,AR('suki','pwBy',2)+AR('suki','pwBy',3)),[h-E()[0].hp,g-E()[1].hp]);
  await use('sente',12,E()[0]);await use('sente',12,E()[1]);ok('先の先: 攻撃する予定の敵だけ弱化',lvTop(E()[0],'down')==AR('sente','lv',2)&&!lvTop(E()[1],'down'));E().forEach(e=>e.st={});
  h=E()[0].hp;g=E()[1].hp;await use('tsubame',12,E()[0]);await use('tsubame',12,E()[1]);ok('燕返し: 攻撃する予定の敵には3回、ほかは2回',h-E()[0].hp==3*D(12,W('tsubame'))&&g-E()[1].hp==2*D(12,W('tsubame')),[h-E()[0].hp,g-E()[1].hp])}
 bt(['B','B']);{act(E()[0],'atk');act(E()[1],'atk');await use('kaeshi',12);const r=P.st.ret[0],h=E().map(e=>e.hp);ok('返し刀: 状態の欄に反撃が出る',meX().some(t=>t=='反撃'+r)&&r==D(12,AR('kaeshi','ret',1)),[meX(),r]);const c=mk('iai',12);c.z='hand';Z.hand[0]=c;const k0=cost('take',c);await endTurn();ok('返し刀: 攻撃してきた敵に返す・次のターンで消える',E().every((e,i)=>h[i]-e.hp==r)&&!P.st.ret,[r,E().map((e,i)=>h[i]-e.hp)]);ok('居合い斬り: 攻撃を受けた回数だけコストが下がる',k0==3&&cost('take',c)==1,[k0,cost('take',c),c.cdn]);move(c,'disc');ok('居合い斬り: 捨てると元のコスト',cost('take',c)==3)}
 bt(['B','B']);{act(E()[0],'atk');act(E()[1],'blk');await use('haba',12);const h=E()[0].hp;await endTurn();ok('刃の羽: 攻撃を受けるたびに返す',h-E()[0].hp==D(12,AR('haba','pass',2)),[h-E()[0].hp,D(12,AR('haba','pass',2))])}
 bt(['B','B']);{E()[0].acts=[{id:'x1',n:'あ',pw:V(100),ops:[['hit','パーティ']]},{id:'x2',n:'い',pw:V(100),ops:[['block']]}];E()[0].bag=null;E()[0].act=E()[0].acts[0];const a=E()[0].act;let n=0;for(let i=0;i<8;i++){const b=E()[0].act;await use('mushi',12,E()[0]);if(E()[0].act!==b)n++}ok('虫の知らせ: 次の行動が変わる',n>=6,[n,E()[0].act.n])}
 bt(['B','sw']);{const s=E()[1];act(E()[0],'atk');await use('shiraha',12,E()[0]);ok('真剣白刃取り: 行動を止める',E()[0].sk>0&&!atkPlan(E()[0]));await use('shiraha',12,s);ok('真剣白刃取り: 中ボスには弱化',!s.sk&&lvTop(s,'down')==6,[s.sk,s.st.lv]);const hp=P.hp;P.bl=9999;await endTurn();ok('真剣白刃取り: 止めるのは1回だけ',!E()[0].sk)}
 bt(['B']);{const e0=G.en;await use('natsu',12);const a=G.en-e0;start();ok('夏の音楽会: 今+2・次のターン−2',a==2&&G.en==val(CFG.en)-2,[a,G.en]);await use('mushin',12);act(E()[0],'atk');const h=E()[0].hp,hp=P.hp;P.bl=0;await endTurn();ok('無念無想: ダメージ0で反撃',P.hp==hp&&h-E()[0].hp==D(12,AR('mushin','ret',1)),[P.hp-hp,h-E()[0].hp])}
 // サイコロガシ: サイコロ
 bt(['B','B']);{G.dFix=9;let h=E()[0].hp;await use('korokoro',13,E()[0]);ok('コロコロ: 出た目の数だけ強い',h-E()[0].hp==D(13,6*AR('korokoro','dHit',2))&&G.dsum==6,[h-E()[0].hp,D(13,6*AR('korokoro','dHit',2))]);P.bl=0;await use('korotate',13);ok('サイコロ盾: 出た目の数だけ強い',P.bl==D(13,6*AR('korotate','dBlk',2),'def'),P.bl);
  h=E()[0].hp;await use('chouhan',13,E()[0]);ok('丁半: 偶数なら攻撃',h-E()[0].hp==D(13,AR('chouhan','dEven',1)));let g=E().map(e=>e.hp);await use('zorome',13);ok('ゾロ目ねらい: 全部同じ目で3倍',E().every((e,i)=>g[i]-e.hp==D(13,AR('zorome','dHit',2)*12*AR('zorome','dZoro',1))),E().map((e,i)=>g[i]-e.hp));h=E()[0].hp;await use('jackpot',13,E()[0]);ok('ジャックポット: 3個そろうと7倍',h-E()[0].hp==D(13,AR('jackpot','dHit',2)*18*AR('jackpot','dZoro',1)),[h-E()[0].hp])}
 bt(['B','B']);{let lo=0,hi=0,e=0,o=0,bad=0;for(let i=0;i<300;i++){const d=dice();if(!(d>=1&&d<=6))bad++;if(d==1)lo++;if(d==6)hi++}ok('サイコロ: 1〜6が同じくらい出る',!bad&&lo>25&&hi>25&&lo<80&&hi<80,[lo,hi]);G.dsum=0;const r0=RNG.s;await use('ikasama',13);ok('イカサマ: 次の2個が6',G.dFix==2&&dice()==6&&dice()==6&&!G.dFix);await use('tsuki',13);let mn=9,mx=0;for(let i=0;i<80;i++){const d=dice();mn=Math.min(mn,d);mx=Math.max(mx,d)}ok('ツキが回る: 目が2〜6になる',mn==2&&mx==6,[mn,mx])}
 bt(['B','B']);{G.dsum=20;let h=E()[0].hp;await use('oodama',13,E()[0]);ok('大玉転がし: 出た目の合計で上がる',h-E()[0].hp==D(13,AR('oodama','pwBy',2)+20*AR('oodama','pwBy',3)),[h-E()[0].hp]);P.hp=maxHp();P.bl=0;await use('funbari',13);const a=P.bl;P.hp=Math.floor(maxHp()/2);P.bl=0;await use('funbari',13);ok('フンばり: HP半分以下で強い',a==D(13,AR('funbari','pwBy',2),'def')&&P.bl==D(13,AR('funbari','pwBy',2)+AR('funbari','pwBy',3),'def'),[a,P.bl]);G.dFix=1;const e0=G.en;await use('unshi',13);ok('運試し: 6ならスタミナ3',G.en-e0==3,G.en-e0);G.dFix=6;const g=E().map(e=>e.hp);await use('daisyoubu',13);ok('大勝負: 6個の合計で決まる',E().every((e,i)=>g[i]-e.hp==D(13,AR('daisyoubu','dHit',2)*36)),E().map((e,i)=>g[i]-e.hp))}
 // ノロイノシシ: 悪い状態
 bt(['B','B']);{const [a,b]=E();await use('wara',14,a);ok('わら人形: Lv2被ダメージ増加3ターン',lvTop(a,'ddown')==2);kabiAdd(a,4);lvAdd(a,'down',1,2);await use('densen',14,a);ok('呪いの伝染: 悪い状態が全部ほかの敵にも付く',lvTop(b,'ddown')==2&&lvTop(b,'down')>=1&&kabiN(b)==4,[b.st]);await use('ushi',14);ok('丑三つ時: Lvが2上がる',lvTop(a,'ddown')==4&&lvTop(b,'ddown')==4,[a.st.lv]);
  a.st={};b.st={};lvAdd(a,'down',1,2);lvAdd(a,'bdown',1,2);kabiAdd(a,1);let h=a.hp;await use('tatari',14,a);ok('たたり突き: 悪い状態の種類で上がる',h-a.hp==D(14,AR('tatari','pwBy',2)+3*AR('tatari','pwBy',3)),[h-a.hp,badN(a)]);a.st={};b.st={};const r=(await use('ushi',14))[0];ok('丑三つ時: 悪い状態の敵がいなければ使えない',r===0)}
 bt(['B','B']);{const [a,b]=E(),h=a.hp;await use('gosun',14,a);const w=D(14,W('gosun'));ok('五寸釘: 状態に残りターンが出る',stTxts(a,true).some(t=>t=='五寸釘'+w+'(残2)'),stTxts(a,true));emit('turnStart');const h1=a.hp;emit('turnStart');ok('五寸釘: 2ターン後に当たる',h1==h&&h-a.hp==w&&!(G.echo||[]).length,[h-h1,h-a.hp,w]);await use('gosun',14,a);recv(a,99999);const g=b.hp;emit('turnStart');emit('turnStart');ok('五寸釘: 倒れていたら別の敵に当たる',g-b.hp==w,[g-b.hp])}
 bt(['B','B']);{const [a,b]=E();lvAdd(a,'down',2,1);await use('matsudai',14);lvAdd(b,'ddown',2,1);lvTick(a);lvTick(a);lvTick(b);lvTick(b);ok('末代まで: 敵の悪い状態がずっと続く',lvTop(a,'down')==2&&lvTop(b,'ddown')==2);P.bl=0;await use('urami',14);ok('うらみの盾',P.bl==D(14,W('urami'),'def')&&lvTop(b,'down')==1);row(['poke',14],['poke',14],['poke',14],['poke',14],['poke',14]);const c=mk('choto',14);ok('猪突猛進: 1段目にディフェンスが無い時だけ',canUse(c)&&(put(1,'dfS',14),!canUse(c)))}
 bt(['B','B']);{const [a]=E();lvAdd(P,'down',2,3);lvAdd(P,'ddown',1,3);await use('norogae',14,a);ok('呪い返し: 自分の悪い状態が敵に移る',!lvTop(P,'down')&&!lvTop(P,'ddown')&&lvTop(a,'down')==2&&lvTop(a,'ddown')==1,[P.st,a.st]);await use('juso',14);ok('呪詛',E().every(e=>lvTop(e,'down')>=2&&lvTop(e,'ddown')>=2&&lvTop(e,'bdown')>=2));await use('tatarigami',14);ok('祟り神',E().every(e=>lvTop(e,'down')==AR('tatarigami','lv',2)&&lvTop(e,'ddown')==AR('tatarigami','lv',2)))}
 // アクティブスキル: 自分のカードを使うと貯まる
 bt(['B','B']);{const n0=RUN.ask[14]||0,m0=RUN.ask[13]||0;await use('tatari',14,E()[0]);await use('poke',14,E()[0]);ok('自分のカードを使うたびチャージ+1',(RUN.ask[14]||0)-n0==2&&(RUN.ask[13]||0)==m0,[RUN.ask]);askAdd(14,99);ok('チャージの上限',RUN.ask[14]==val(ASK[14].need));busy=false;await useAsk(14);ok('使うと0に戻る・使ったこと自体では貯まらない',(RUN.ask[14]||0)==0&&E().every(e=>lvTop(e,'down')==AR('tatarigami','lv',2)),[RUN.ask])}
 // でたらめに使っても止まらない・カードの枚数が合う
 {const ids=[7,8,9,10,11,12,13,14].flatMap(i=>SPECIES[i].plus.filter(x=>T[x]).map(x=>[x,i])),err=[];let n=0;for(let r=0;r<2;r++)for(let k=0;k<ids.length;k+=5){bt(r?['B','sw','hari']:['B','B'],[7,9,11,13].map((x,j)=>r?x+1:x));E().forEach(e=>{e.hp=e.mhp=90});for(const [id,o] of ids.slice(k,k+5)){for(const x of [id,T[id].up].filter(Boolean)){if(!foes().length)break;const c=put(n++%5,x,o);G.en=9;const all=()=>[Z.deck,Z.hand,Z.disc,Z.gone,...Z.lane,...Z.up].flat().length,a0=all();try{PRE=alive()[0];await take(c.col,n%4==0?'h':'u');if(all()<a0&&!T[x].ops.some(q=>q[0]=='x'))err.push(x+' 枚数'+a0+'→'+all());LVL().flat().forEach(z=>fx(z));render()}catch(e){err.push(x+' '+e.message)}PRE=null}}if(foes().length){try{await endTurn();render()}catch(e){err.push('ターン終了 '+e.message)}}}ok('専用カード'+ids.length+'種と強化版を、場から使っても止まらない・枚数が減らない',!err.length,err.slice(0,6))}
 // 前のセーブを読んでも、おまかせ版の味方がいる
 {G=null;CRS=null;PARTY=[0,1,2,3];const o=saveAll();ok('セーブに味方が入る',o&&o.units.length==UNITS.length);loadText(JSON.stringify(o));ok('読み込んでも8体がいる',CH.length==UNITS.length&&[7,14].every(i=>CH[i]&&CH[i].n==SPECIES[i].n))}
 return out}],
['おまかせ版の敵',async()=>{const out=[];const ok=(n,c,x)=>out.push((c?'OK  ':'NG  ')+n+(x!==undefined&&!c?' → '+JSON.stringify(x):''));if(!T.houshi)return ['OK  (おまかせ版だけの確認)'];
 FX.speed=Object.keys(FX.sc).find(k=>!FX.sc[k])||FX.speed;const nap=()=>new Promise(r=>setTimeout(r,0));
 const bt=(es,L=1,pt=[0,1,2,3])=>{PARTY=[...pt];expStart();CRS.ex.L=L;CRS.ex.t='b';CRS.coin=50;fight(es)},E=()=>G.es,use=async(id,o,e)=>{const c=mk(id,o);c._u=0;if(e)PRE=e;await useCard(c);PRE=null;return c},hit=(e,n)=>{const h=e.hp,d=recv(e,n);onAttacked(e,n);return h-e.hp},life=()=>{P.hp=maxHp()*3;P.bl=0},
  act=async t=>{A(t);for(let i=0;i<900&&busy;i++)await nap()},go=async()=>{life();const h=P.hp;await act('e');return h-P.hp},setA=(e,id)=>{e.act=e.acts.find(a=>a.id==id||a.n==id);e.nx=null};
 window.tpCard=async(m,a,c)=>a.length?0:null;window.tpEnemy=async()=>alive()[0];window.choose=async(m,o)=>o[0]&&o[0].v;window.tpMulti=async(m,a,n)=>Array.from({length:Math.min(n,a.length)},(_,i)=>i);
 const NEW=['zenmai','reizou','moya','buranko','chiku','oumu','shabon','nige','metro','ikari','nuke','nukeM','kabuto','onion','taiko','shiki','fuega','mokkin','daida','bsaru','raimon','ootori','ootoriE'];
 ok('新しい敵23種(セットの部下・アンコール・中身を含む)',NEW.every(id=>ENEMY[id]),NEW.filter(id=>!ENEMY[id]));ok('仮の名前の敵がいない(敵A・敵Bは昔の試し用)',!Object.values(ENEMY).some(e=>/\(仮\)/.test(e.n)));
 {const bad=[];NEW.forEach(id=>{const E0=ENEMY[id];if(!E0.noScout&&!SCSP[id])bad.push(id+' 味方版');(E0.tr||[]).forEach(t=>{if(!ETR[t[0]])bad.push(id+' 特性'+t[0])});[...E0.acts,...Object.values(E0.modes||{}).flatMap(m=>m.acts||[])].forEach(a=>{a.ops.forEach(q=>{if(!OPS[q[0]])bad.push(id+' 部品'+q[0]);if(!EOT[q[0]])bad.push(id+' 文'+q[0])});if(a.nx&&!E0.acts.concat(Object.values(E0.modes||{}).flatMap(m=>m.acts||[])).some(b=>b.id==a.nx))bad.push(id+' 次'+a.nx)})});ok('新しい敵: 部品・文・特性・次の行動・味方版がそろっている',!bad.length,bad)}
 // どの敵も10ターン: 予告どおりのダメージ・画面に undefined が出ない
 {let atk=0;on('hurt',q=>{if(q.o===P&&q.tag==null)atk+=q.d+q.bk});const bad=[];for(const es of [['zenmai'],['reizou'],['moyas'],['buranko'],['chiku'],['oumu'],['shabon'],['metro'],['ikari'],['nuke'],['nukeM'],['kabuto'],['onion'],['kanoke'],['daida'],['bsaru'],['raimon'],['ootori'],['ootoriE']]){bt(es,3);for(let t=0;t<10&&!G.over;t++){P.st.lv={};life();render();const tx=document.body.innerText+foes().map(e=>foeDet(e)).join()+foes().map(e=>dexEnemyRow(e.id,1)).join();if(/undefined|NaN|\[\d\]/.test(tx))bad.push(es+' T'+t+' 文');const w=eTotal();atk=0;await go();const d=atk;if(d!=w)bad.push(es+' T'+(t+1)+' 予告'+w+' 実際'+d)}}ok('予告の合計と、実際に受けるダメージが同じ',!bad.length,bad.slice(0,8))}
 // 1層
 bt(['zenmai']);{const [e]=E();const D=[];for(let i=0;i<7;i++)D.push(await go());ok('ゼンマイマイ: 巻くたびに攻撃が6ずつ増える',D.join()=='0,18,18,0,24,24,0',D)}
 bt(['reizou']);{const [e]=E();setA(e,'冷気');await act('e');ok('ユウレイゾウコ: カード1枚にコスト+1',LVL().flat().filter(c=>c.en.includes('costUp1')).length==1)}
 bt(['moyas']);{const [a,b,c]=E();ok('モヤシマイ: 3体・強さ点9',E().length==3&&G.pts==9);recv(a,999);ok('モヤシマイ: 1体倒れると残りの追加ダメージ+6',b.st.xd==6&&c.st.xd==6);recv(b,999);ok('2体倒れると+12',c.st.xd==12)}
 bt(['buranko']);{const [e]=E();await go();ok('カサブランコ: 2ターン目に大きな攻撃',e.act.id=='b2'&&brkLeft(e)==3&&itKinds(e,e.act)[0][2]==84,[e.act.n,itKinds(e,e.act)]);for(let i=0;i<3;i++)hit(e,5);const d=await go();ok('3回当てると止まる・次は勢いをつける',d==0&&e.act.id=='b1',[d,e.act.n])}
 bt(['chiku','B']);{const [e,b]=E();ok('チクワラビー: 状態に出る',stTxts(e).includes('すり抜け1回'));const a=hit(e,20),c=hit(e,20);ok('毎ターン、最初のアタックだけ当たらない',a==0&&c==20,[a,c]);ok('使ったあとは状態から消える',!stTxts(e).includes('すり抜け1回'));await go();ok('次のターンはまた1回すり抜ける',hit(e,20)==0);ok('ほかの敵には関係ない',hit(b,20)==20);e.holeT=0;const h=e.hp;recv(e,9,'nonAtk');ok('アタックでないダメージは当たる(穴も使わない)',h-e.hp==9&&stTxts(e).includes('すり抜け1回'))}
 bt(['oumu']);{const [e]=E();setA(e,'まねっこ');ok('オウムガエシ: 受けていなければ32',cpDmg(e,100)==32&&eTotal()==32,[cpDmg(e,100)]);hit(e,50);hit(e,11);ok('最後に受けたアタックと同じ11',cpDmg(e,100)==11&&eTotal()==11&&atkPlan(e));ok('実際も11',await go()==11);setA(e,'まねっこ');ok('次のターンは元の32に戻る',cpDmg(e,100)==32);lvAdd(e,'down',5,2);hit(e,20);ok('弱化で減る',cpDmg(e,100)==10,cpDmg(e,100))}
 // 2層
 bt(['shabon'],2);{const [e]=E();ok('シャボンサイ: 1回に受けるのは20まで',hit(e,100)==20&&hit(e,7)==7);const h=e.hp;recv(e,60,'nonAtk');ok('アタックでないダメージも20まで',h-e.hp==20)}
 bt(['nige','shabon'],2);{const [e]=E();const p0=G.pts;await go();ok('ニゲアシカ: 1ターン目に8盗む',CRS.coin==42&&e.loot==8&&/盗/.test(stTxts(e).join()),[CRS.coin,e.loot]);await go();ok('2ターン目に12盗む',CRS.coin==30&&e.loot==20,[CRS.coin,e.loot]);const e2=e;ok('3ターン目の予告は「逃げる」',e.act.id=='n3'&&itKinds(e,e.act)[0][1]=='run');await go();ok('3ターン目の終わりに逃げる(倒したことにならない)',e.fled&&e.dead&&e.hp>0&&!G.over&&foes().length==1,[e.fled,G.over]);ok('逃げた分の強さ点が減る',G.pts==p0-6,G.pts);ok('逃げた敵はスカウトの候補に出ない',scCand().map(c=>c.id).join()=='shabon',scCand().map(c=>c.id));render();ok('逃げたあとの画面',!/undefined|NaN/.test(document.body.innerText))}
 bt(['nige'],2);{const [e]=E();await go();recv(e,999);await act('z');ok('ニゲアシカ: 倒すと盗まれた養貨が戻る',G.cn!=null&&CRS.coin==50+G.cn&&G.over=='勝利!',[CRS.coin,G.cn,G.over])}
 bt(['nige'],2);{const [e]=E();await go();await go();await go();ok('最後の1体が逃げたら勝ち(養貨は無し)',G.over=='勝利!'&&G.cn==0&&CRS.coin==30,[G.over,G.cn,CRS.coin])}
 bt(['nige','neko'],2);{await go();await go();await go();ok('ニゲアシカが逃げて、踊り子ネコだけになると倒れる',G.over=='勝利!',[G.over,foes().map(e=>e.n)])}
 bt(['metro'],2);{const D=[];for(let i=0;i<5;i++)D.push(await go());ok('メトロノームシ: 1→2→3→4回→1回',D.join()=='15,30,45,60,15',D)}
 // 3層
 bt(['ikari'],3);{const [e]=E();for(let i=0;i<4;i++)hit(e,5);ok('イカリング: アタックを受けるたび追加ダメージ+2',e.st.xd==8,e.st);recv(e,5,'nonAtk');ok('アタック以外では怒らない',e.st.xd==8);setA(e,'頭を冷やす');await go();ok('頭を冷やすと0に戻る',!e.st.xd&&e.bl==70,[e.st.xd,e.bl])}
 bt(['nuke'],3);{const [e]=E();recv(e,999);await act('z');const m=foes();ok('ヌケガラス: 倒すと中身が出る(そのターンは動かない)',!G.over&&m.length==1&&m[0].id=='nukeM'&&m[0].st.idle&&eTotal()==0,[G.over,m.map(x=>x.id)]);recv(m[0],999);await act('z');ok('中身も倒すと勝ち',G.over=='勝利!')}
 bt(['kabuto','mole'],3);{const [e,m]=E();ok('カブトガニバル: 1ターン目に全員の追加ダメージ+3',e.st.xd==3&&m.st.xd==3&&P.st.xd==3);const c=mk('poke',0);ok('自分の攻撃も3増える',amt(c)==amt0(c)+3);await go();ok('2ターン目は+6',e.st.xd==6&&P.st.xd==6);recv(e,999);await go();ok('倒すと、それ以上は増えない',P.st.xd==6)}
 // 中ボス
 bt(['onion']);{const [e]=E();ok('オニオングラタンク: 皮3枚・障壁6',e.md=='k3'&&wallOf(e)==6&&hit(e,20)==14);recv(e,100,'nonAtk');await act('z');ok('4分の1減ると皮2枚・弱化Lv2',e.md=='k2'&&wallOf(e)==4&&lvTop(P,'down')==2,[e.md,e.hp]);recv(e,200,'nonAtk');await act('z');ok('一気に減ると、その分むける',e.md=='k0'&&wallOf(e)==0&&mdMul(e,'atk')==1.45,[e.md,e.hp])}
 bt(['kanoke'],2);{const L=()=>foes().map(e=>e.id).join();ok('カンオケストラ: 4体・指揮者は最後に動く',L()=='taiko,fuega,mokkin,shiki'&&G.kind=='elite'&&G.pts==15,[L(),G.pts]);const s=G.es[3];recv(G.es[1],999);await act('z');ok('楽器が1体倒れても続く',L()=='taiko,mokkin,shiki'&&!G.over);setA(s,'呼びもどす');ok('予告に、呼びもどす楽器の名前',/フエガイコツをHP半分/.test(eNext(s)),eNext(s));await go();const f=foes().find(e=>e.id=='fuega');ok('呼びもどす: HP半分で戻る',f&&f.hp==50&&f.act&&trOf(f,'minion'),L());setA(s,'タクトを振る');await go();ok('タクト: 楽器だけLv3増強',foes().filter(e=>lvTop(e,'up')==3).length==3&&!lvTop(s,'up'));recv(s,9999);await act('z');ok('指揮者を倒すと全員倒れて勝ち',G.over=='勝利!');ok('スカウトは指揮者だけ',scCand().map(c=>c.id).join()=='shiki')}
 bt(['daida'],3);{const [e]=E();const S=new Set();let same=0,pv=null;for(let i=0;i<8;i++){if(e.waga==pv)same++;pv=e.waga;S.add(e.waga);await go()}ok('ダイダラボッチャマ: 見たくない分類が毎ターン変わる・3種とも出る',S.size==3&&!same,[[...S],same]);delete e.st.xd;e.waga='ディフェンス';await use('dfS',0);ok('その分類を使うと追加ダメージ+4',e.st.xd==4,e.st);await use('poke',0,e);ok('ほかの分類なら増えない',e.st.xd==4);ok('状態に出る',stTxts(e).includes('見たくない:ディフェンス'))}
 // 層ボス
 bt(['bsaru']);{const [e]=E();ok('ボスザルコファガス: 棺の中・障壁8',e.md=='hako'&&wallOf(e)==8);const M=[],N=[];for(let i=0;i<8;i++){M.push(e.md);N.push(e.act.id);await go()}ok('3ターン中・4ターン外を繰り返す',M.join()=='hako,hako,hako,saru,saru,saru,saru,hako'&&N.join()=='h1,h2,h3,r1,r2,r3,r4,h1',[M,N]);e.md='saru';ok('外では受けるダメージが20%増える',hit(e,50)==60&&wallOf(e)==0)}
 bt(['raimon'],2);{const [e]=E();const N=[];for(let i=0;i<9;i++){N.push(e.md+'.'+e.act.id);await go()}ok('カミナリモン: 風4ターン→雷4ターン→風',N.join()=='fu.f1,fu.f2,fu.f3,fu.f4,rai.r1,rai.r2,rai.r3,rai.r4,fu.f1',N);e.hp=rd(e.mhp*.41);recv(e,30,'nonAtk');await act('z');ok('HP40%以下で風神雷神・行動も変わる',e.md=='both'&&e.act.id=='b1',[e.md,e.act.id]);await go();await go();await go();ok('もう門は回らない',e.md=='both'&&e.act.id=='b1',[e.md,e.act.id])}
 bt(['ootori'],3);{const [e]=E();P.bl=0;setA(e,'熊手');life();P.bl=81;await act('e');ok('オオトリサマの熊手: バリアを半分うばう',e.bl>=40&&e.bl<=41,[e.bl]);recv(e,9999);await act('z');const m=foes();ok('倒すとアンコール(まだ勝ちではない)',!G.over&&m.length==1&&m[0].id=='ootoriE',[G.over,m.map(x=>x.id)]);const D=[];for(let i=0;i<4;i++)D.push(await go());ok('三三七拍子',D.join()=='78,78,182,0',D);recv(foes()[0],9999);await act('z');ok('アンコールを倒すと勝ち・もう出てこない',G.over=='勝利!',G.over)}
 // 敵パーティにメトロノームシが入る
 {const pool=EPT.pool;EPT.pool=['metro'];bt(['party'],2);EPT.pool=pool;const D=[];for(let i=0;i<4;i++)D.push(await go());ok('敵パーティのメトロノームシ: メンバーごとに1→2→3→4回',D[1]==D[0]*2&&D[2]==D[0]*3&&D[3]==D[0]*4,D)}
 // 出る場所
 {const c=(L,h,n,f)=>{const S=new Set();for(let i=0;i<n;i++)exEnc(()=>'B',L,h,()=>0,f).forEach(x=>S.add(x));return S};const w=c(1,'w',300,0),f=c(1,'f',500,4),b=c(1,'b',500,8);ok('1層: 弱い敵・前半・後半に新しい敵が出る',['zenmai','reizou'].every(x=>w.has(x))&&['moya','buranko'].every(x=>f.has(x))&&['chiku','oumu'].every(x=>b.has(x)),[[...w],[...f],[...b]]);
  const a2=c(2,'f',300,1),b2=c(2,'b',300,7);ok('2層: 前半にメトロノームシ、後半にシャボンサイ・ニゲアシカ',a2.has('metro')&&b2.has('shabon')&&b2.has('nige'));const a3=c(3,'f',300,0),b3=c(3,'f',300,3),c3=c(3,'b',300,7);ok('3層: 3つのエリアに1種ずつ増えた',a3.has('ikari')&&b3.has('nuke')&&c3.has('kabuto'),[[...a3],[...b3],[...c3]]);
  const bs=L=>[...new Set(Array.from({length:80},()=>spotEs('boss',L)[0]))].sort().join(),sw=L=>new Set(Array.from({length:120},()=>spotEs('sw',L)[0]));ok('層ボスは2体から1体',bs(1)=='boss,bsaru'&&bs(2)=='TR,raimon'&&bs(3)=='boss3,ootori',[bs(1),bs(2),bs(3)]);ok('中ボスの候補',sw(1).has('onion')&&sw(2).has('taiko')&&sw(3).has('daida'))}
 {const s=esTxt(FSET.kanoke.es),m=esTxt(FSET.moyas.es);ok('マップの敵の名前',s=='カンオケストラ'&&/モヤシマイ/.test(m)&&/3/.test(m),[s,m])}
 return out}],
['おまかせ版のナチュリファクト',async()=>{const out=[];const ok=(n,c,x)=>out.push((c?'OK  ':'NG  ')+n+(x!==undefined&&!c?' → '+JSON.stringify(x):''));if(!T.houshi)return ['OK  (おまかせ版だけの確認)'];
 FX.speed=Object.keys(FX.sc).find(k=>!FX.sc[k])||FX.speed;const nap=()=>new Promise(r=>setTimeout(r,0));
 window.tpCard=async(m,a,c)=>a.length?0:null;window.tpEnemy=async()=>alive()[0];window.choose=async(m,o)=>o[0]&&o[0].v;window.tpMulti=async(m,a,n)=>Array.from({length:Math.min(n,a.length)},(_,i)=>i);
 // nrs を持って戦闘を始める。敵は攻撃しないようにして、HP10000にする
 const bt=(nrs,es=['B'],o={})=>{home();PARTY=o.pt||[0,1,2,3];expStart();CRS.ex.t=o.t||'b';CRS.coin=o.coin!=null?o.coin:50;nrs.forEach(id=>nrGet(id,null));if(o.hp)CRS.hp=o.hp;FIGHT.t={n:'t',es};init('t');G.es.forEach(e=>{e.hp0_=e.hp;if(!o.keep)e.act={n:'',ops:[]}})},E=()=>G.es,use=async(id,ow=0,e)=>{const c=mk(id,ow);c._u=1;if(e)PRE=e;await useCard(c);PRE=null;return c},
  act=async t=>{A(t);for(let i=0;i<900&&busy;i++)await nap()},end=async()=>{E().forEach(e=>{if(!e.keepA)e.act={n:'',ops:[]}});await act('e')},r1=(...ids)=>ids.forEach((id,j)=>{const c=mk(id,0);c.z='lane';c.col=j;Z.lane[j][0]=c}),dmg=(e,f)=>{const h=e.hp;return Promise.resolve(f()).then(()=>h-e.hp)};
 const NEW=NR.slice(NR.findIndex(r=>r.id=='kagami'),NR.findIndex(r=>r.id=='tutDummy')),ARC=NEW.filter(r=>r.arch);
 ok('新しいナチュリファクト38種・アーキ14種',NEW.length==52&&ARC.length==14&&GACHA.pool.arch.length==14,[NEW.length,ARC.length]);
 {const TR=['battleStart','turnStart','turnEnd','played','stocked','killed','effDisc','shufAct','cardEn','lvGive','meetShop','deckAdd','battleWon','got','skipRew','meHit','hurt','removed','askUsed','dice'],bad=[];NEW.forEach(r=>{(r.on||[]).forEach(s=>{if(!TR.includes(s.tr))bad.push(r.id+' '+s.tr);(s.fx||[]).forEach(f=>{if(!NRFX[f[0]])bad.push(r.id+' '+f[0])});if(s.if&&!NRIF[s.if[0]])bad.push(r.id+' '+s.if[0])});if(r.pwX&&!NRPX[r.pwX[0]])bad.push(r.id+' '+r.pwX[0]);if(/。/.test(r.d))bad.push(r.id+' 句点');if(!nmB(r.n,1).includes('<wbr>')&&[...r.n].length>5)bad.push(r.id+' 名前の切れ目')});ok('新しい行の書き方がそろっている(できごと・部品・条件・句点なし・名前の切れ目)',!bad.length,bad);ok('IDが重ならない',new Set(NR.map(r=>r.id)).size==NR.length)}
 ok('アーキは報酬・店に出ない・図鑑には出る',(expStart(),!nrPool().some(r=>r.arch)&&dexNrIds().includes('aRei')));
 {const a=DEX.nr.aRei;for(let i=0;i<4000&&!OWN.aRei;i++)gachaOnce();ok('アーキはガチャで引くと図鑑に載る',!!DEX.nr.aRei&&OWN.aRei>0,[!!a,OWN.aRei])}
 // 出る条件
 {PARTY=[0,2,3,3].slice(0,3);expStart();CRS.deck=[mk('poke',0)];const q=id=>nrPool().some(r=>r.id==id),a=[q('kashitsu'),q('namari'),q('juden')];CRS.deck.push(mk('kabipanP',0),mk('korokoro',0));const b=[q('kashitsu'),q('namari')];CRS.deck=[mk('poke',0)];nrGet('kagami');nrGet('enpitsu');const c=[q('kashitsu'),q('namari')];PARTY=[0,1,2,3];expStart();ok('出る条件: カード(強化版も)・関係するナチュリファクト・アクティブスキル',!a.some(x=>x)&&b.every(x=>x)&&c.every(x=>x)&&q('juden'),[a,b,c])}
 // 1つずつ
 bt(['kagami']);ok('カビガミ餅: 開幕に敵全体カビ5',E().every(e=>kabiN(e)==5),E().map(kabiN));bt(['kagami','kashitsu']);await end();ok('過湿器: カビが2ずつ増える',kabiN(E()[0])==7,kabiN(E()[0]));
 bt(['shachi']);P.bl=100;await end();ok('シャチホコ: バリアの30%が残る',P.bl==30,P.bl);bt([]);P.bl=100;await end();ok('シャチホコが無ければ全部消える',P.bl==0,P.bl);
 bt(['metro']);{const a=[];for(let i=0;i<6;i++){const n=G.en;await use('dfS');a.push(G.en-n)}ok('メトロノーム: 5枚目だけスタミナ1',a.join()=='0,0,0,0,1,0',a)}
 bt(['bunbetsu']);{const n=G.en;await use('junk');ok('ゴミ箱: 妨害カードをプレイするとスタミナ1',G.en==n+1,G.en-n)}
 bt(['suihei']);r1('poke','poke','poke','poke','dfS');G.en=0;nrFire('turnStart',{ly:'add'});const s4=G.en;r1('poke','poke','poke','dfS','dfS');G.en=0;nrFire('turnStart',{ly:'add'});ok('水平器: 同じ分類が4枚でスタミナ2・3枚なら無し',s4==2&&G.en==0,[s4,G.en]);
 bt(['namari']);{const s=new Set();for(let i=0;i<400;i++)s.add(dice());ok('鉛入りサイコロ: 1が出ない',!s.has(1)&&s.size==5,[...s])}
 {const s={};for(let i=0;i<60;i++){bt(['enpitsu']);const k=+/目 (\d)/.exec(G.msg||'目 0')[1]||0,d=ENEMY.B.hp-E()[0].hp;s[P.bl==80?'バ':G.en==8?'ス':d==50?'ダ':'?'+[P.bl,G.en,d]]=1}ok('えんぴつ: 目によってバリア80・スタミナ2・50ダメージ',Object.keys(s).sort().join()==['バ','ス','ダ'].sort().join(),s)}
 bt(['kugi']);{const e=E()[0],h=e.hp;await use('wara',0,e);const d=h-e.hp;await use('houshi',0);const d2=h-e.hp-d;ok('恨みっこなしの釘: 悪い状態を付けると8ダメージ(カビでは出ない)',d==8&&d2==0,[d,d2])}
 bt(['zenshin']);{const a=[];for(let i=0;i<8;i++){a.push(G.en);P.hp=maxHp();await end()}ok('ゼンマイ心臓: 4・8ターン目にスタミナ+2',a.join()=='6,6,6,8,6,6,6,8',a)}
 bt(['hijou']);recv(P,Math.ceil(maxHp()*.4));const h0=P.bl;recv(P,Math.ceil(maxHp()*.2));const h1=P.bl;P.bl=0;P.hp=maxHp();recv(P,Math.ceil(maxHp()*.6));ok('走る非常口: 半分以下になった時に1回だけバリア150',h0==0&&h1==150&&P.bl==0,[h0,h1,P.bl]);
 bt(['mezamashi']);ok('爆音目覚まし: 1ターン目にLv4被ダメージ増加',lvTop(E()[0],'ddown')==4,E()[0].st);await end();ok('爆音目覚まし: 1ターンで切れる',!lvTop(E()[0],'ddown'));
 bt(['chokin']);CRS.coin=100;emit('meetShop');ok('貯金箱: 養貨の20%を得る',CRS.coin==120,CRS.coin);
 bt(['juden']);ok('充電スタンド: 1体のチャージ+3',RUN.ask[1]==3,RUN.ask);
 bt(['saboten'],['B','B']);{const e=E()[0],h=e.hp;meHit(e);ok('サボりサボテン: 攻撃してきた敵に6ダメージ',h-e.hp==6&&E()[1].hp==E()[1].hp0_,h-e.hp)}
 bt(['denchi']);{G.en=5;await end();const a=G.en;G.en=1;await end();const b=G.en;G.en=0;await end();const c=G.en;P.st.carry=1;G.en=4;await end();ok('残り物バッテリー: 2まで持ち越す・予備電源とは重ならない',[a,b,c,G.en].join()=='8,7,6,10',[a,b,c,G.en])}
 bt(['issho']);{ok('一升びん: 状況に「未使用」',uiNR().includes(UTX.NR.残り));recv(P,99999);const a=P.hp,u=uiNR().includes(UTX.NR.空);recv(P,99999);ok('一升びん: 1度だけ最大HPの30%で復活・「使用済み」',a==rd(maxHp()*.3)&&u&&P.hp==0,[a,u,P.hp]);const t=(P.hp=50,G.over='勝利!',CRS.hp=50,saveText());loadText(t);ok('一升びん: 使った印はセーブに残る',CRS&&CRS.nrc['issho:use']==1);CRS.ex.t='b';FIGHT.t={n:'t',es:['B']};init('t');recv(P,99999);ok('一升びん: 次の戦闘でも復活しない',P.hp==0,P.hp)}
 bt(['issho']);P.hp=1;OPS.hpCost({},5);ok('一升びん: カードでHPを失った時も復活する',P.hp==rd(maxHp()*.3),P.hp);
 bt(['makizushi']);E().forEach(e=>recv(e,99999));await act('z');ok('虎の巻き寿司: カード報酬が4択・画面に4枚',G.rew.length==4&&document.querySelectorAll('.rwC .c').length==4,[G.rew.length,document.querySelectorAll('.rwC .c').length]);
 bt(['aYoku']);ok('欲ばりエンジン: スタミナ7',G.en==7);E().forEach(e=>recv(e,99999));await act('z');ok('欲ばりエンジン: カード報酬が2択',G.rew.length==2,G.rew.length);bt(['aYoku','makizushi']);E().forEach(e=>recv(e,99999));await act('z');ok('両方で3択に戻る',G.rew.length==3);
 {const avg=f=>{let s=0;for(let i=0;i<300;i++)s+=shopPrice(V(100));return s/300};bt([]);const a=avg();bt(['waribashi']);const b=avg(),r=rmCost();ok('割引割り箸: 値段が2割安い・除去は同じ',Math.abs(b/a-.8)<.03&&r==val(SHOP.rm.base),[a,b,r])}
 bt(['akabeko']);{const c=mk('poke',0),x=amt(c),d=amt(mk('dfS',0));await use('dfS');const y=amt(mk('poke',0));await use('poke',0,E()[0]);const z=amt(mk('poke',0));ok('赤べこダルマ: 最初のオフェンスだけ2倍(ディフェンスは変わらない)',x==y&&Math.abs(x-2*z)<=1&&d==amt(mk('dfS',0)),[x,y,z])}
 bt(['pen10']);{const z=amt(mk('poke',0)),a=[];E()[0].hp=99999;for(let i=0;i<11;i++){a.push(amt(mk('poke',0)));G.en=9;await use('poke',0,E()[0])}ok('十年筆: 10枚目だけ2倍・「あと9枚」',a.map((x,i)=>i==9?Math.abs(x-2*z)<=1:x==z).every(x=>x)&&uiNR().includes('あと9枚'),a)}
 bt(['horn','sumika'],['B','B']);{const n=G.en,c=CRS.coin;recv(E()[0],99999);ok('ホルン・光り物の巣: 倒すとスタミナ2・養貨2',G.en==n+2&&CRS.coin==c+2,[G.en-n,CRS.coin-c])}
 bt(['hanabi'],['B','B']);{const a=E().map(e=>e.hp0_-0);ok('線香花火: ターン開始時に敵全体6ダメージ',E().every(e=>{return ENEMY.B.hp-e.hp==6}),E().map(e=>e.hp));}
 bt(['nikki']);await end();P.hp=maxHp();const nk=P.bl;await end();ok('日記帳: 3ターン目にバリア120',nk==0&&P.bl==120,[nk,P.bl]);
 bt(['shukudai']);{E()[0].hp=5000;for(let i=0;i<6;i++){P.hp=maxHp();await end()}const h=E()[0].hp;P.hp=maxHp();await end();ok('夏休みの宿題: 7ターン目の終わりに200ダメージ',h==5000&&E()[0].hp==4800&&G.turn==8,[h,E()[0].hp])}
 bt(['shirohata']);{await use('dfS');await end();const a=G.en;await use('poke',0,E()[0]);E()[0].hp=500;await end();ok('白旗: オフェンスを使わなかった次のターンだけスタミナ+2',a==8&&G.en==6,[a,G.en])}
 bt(['dumbbell','tebukuro']);const xa=P.st.xd;bt(['dumbbell','tebukuro'],['sw'],{t:'sw'});ok('ダンベル・白手袋: 追加ダメージ2・中ボスなら6',xa==2&&P.st.xd==6,[xa,P.st.xd]);
 bt(['tsugiki']);{const n=Z.disc.length;await use('chain');const c=mk('junk',null);move(c,'gone');ok('接ぎ木の枝: 取り除かれるたび捨て札に1枚(遠征のデッキは増えない)',Z.disc.length==n+1&&CRS.deck.length==buildDeck().length,[n,Z.disc.length])}
 {let k=0;for(let i=0;i<80;i++){bt(['spoon']);const c=mk('inspire',1);Z.lane[0][0]=c;c.z='lane';c.col=0;A('t',0);for(let j=0;j<200&&busy;j++)await nap();if(c.z=='disc')k++}let v=0;for(let i=0;i<10;i++){bt(['spoon']);const c=mk('chain',0);toUsed(c);if(c.z=='gone')v++}ok('へそまがりスプーン: 使い捨ては約半分が捨て札へ・消滅は必ず消える',k>22&&k<58&&v==10,[k,v])}
 bt(['maniau']);{E().forEach(e=>recv(e,99999));await act('z');const m=maxHp(),h=CRS.hp;pickRew(-1);ok('お断りの札: 取らないと最大HP+2%',maxHp()==m+rd(m*.02)&&CRS.hp==h+rd(m*.02),[m,maxHp()])}
 {home();expStart();CRS.hp=10;const m=maxHp();nrGet('katsudon','t');ok('勝つ丼: 最大HP+8%で全回復',maxHp()==m+rd(m*.08)&&CRS.hp==maxHp(),[m,maxHp(),CRS.hp]);const c=CRS.coin;nrGet('maizou','t');ok('埋蔵金: 養貨40',CRS.coin==c+40);const n=CRS.deck.length;nrGet('kyouzai','t');ok('通信教育: 3枚が強化される・枚数は同じ',CRS.deck.filter(x=>/P$/.test(x.id)).length==3&&CRS.deck.length==n&&CRS.coin==c+40,CRS.deck.map(x=>x.id))}
 {home();EQ=newEq();OWN.katsudon=1;OWN.aRei=1;EQ.norm[0]='katsudon';EQ.arch[0]='aRei';expStart();ok('装備して遠征を始めても効く(勝つ丼・闘魂ハチマキ)',CRS.hp==maxHp()&&CRS.mh>0&&hasNR('aRei'),[CRS.hp,maxHp()]);home();init('B');ok('ステージでも動く',P.hp==maxHp()&&P.st.xd==1,[P.hp,P.st.xd]);EQ=newEq();home()}
 bt(['subako']);{P.hp=100;await use('chain');ok('巣箱: パッシブでHP2%回復',P.hp==100+rd(maxHp()*.02),P.hp)}
 bt(['uchiwa','nabebuta']);{const e=E()[0];e.hp=5000;const b=[];for(let i=0;i<4;i++){const q=P.bl;await use('poke',0,e);b.push(P.bl-q)}const d=[];for(let i=0;i<3;i++){const h=e.hp;await use('dfS');d.push(h-e.hp)}ok('左うちわ: オフェンス3枚でバリア / なべぶた: ディフェンス3枚で全体ダメージ',b[0]==0&&b[1]==0&&b[2]>0&&b[3]==0&&d[0]==0&&d[1]==0&&d[2]==pow(V(pst('atk')),V(60)),[b,d])}
 // アーキ
 bt(['aRei']);{const a=[P.st.xd];for(let i=0;i<2;i++){P.hp=maxHp();await end();a.push(P.st.xd)}ok('闘魂ハチマキ: 毎ターン追加ダメージ+1',a.join()=='1,2,3',a)}
 bt(['aCode'],['B'],{pt:[1,7,8,2]});{ok('ほぼ永久機関: 開幕に全員チャージ2',[1,7,8].every(o=>RUN.ask[o]==2),RUN.ask);RUN.ask[7]=99;const n=G.en;await act('z');A('p',7);for(let i=0;i<900&&busy;i++)await nap();ok('ほぼ永久機関: アクティブスキルでスタミナ2',G.en==n+2,[n,G.en])}
 bt(['aNiwa'],['B','B']);{const a=amt(mk('meteor',0)),d=amt(mk('dfL',0));recv(E()[0],99999);ok('大物ねらい: 敵が1体になると攻撃+25%',Math.abs(amt(mk('meteor',0))/a-1.25)<.04&&d==amt(mk('dfL',0)),[a,amt(mk('meteor',0))])}
 bt(['aTire']);{const a=[];const f=async n=>{G.en=n;await use('dfS');a.push(G.en)};await f(1);await f(0);await f(0);P.hp=maxHp();await end();await f(0);ok('スペアタイヤ: 1ターンに1回だけ',a.join()=='1,1,0,1',a)}
 bt(['aKabi']);{const e=E()[0];const c=mk('houshi',0),v=kabiV(c,25);await use('houshi');const a=kabiN(e);await use('baiyou',0,e);ok('ぬか床: 付与が+2・倍にする時は足さない・文の数も合う',a==v+2&&kabiN(e)==2*a&&withN(()=>fx(c)).includes(String(v+2)),[v,a,kabiN(e)])}
 bt(['aShiro']);{P.bl=100;const h=E()[0].hp;P.hp=maxHp();E()[0].hp=900;await end();ok('歩く一夜城: バリアの25%のダメージ',E()[0].hp==875,E()[0].hp)}
 bt(['aTan']);{const a=beatN();const c=mk('solo',9);ok('イントロ太鼓: 3枚目から数える(ソロパートは1枚目の強さにならない)',a==3&&PWN.first()==0,a)}bt(['aTan','metro']);{const a=[];for(let i=0;i<4;i++){const n=G.en;await use('dfS');a.push(G.en-n)}ok('イントロ太鼓+メトロノーム: 3枚で5枚目',a.join()=='0,0,1,0',a)}
 bt(['aKarasu'],['B','B']);{const h=E().map(e=>e.hp);await use('junk');ok('宝の山: 妨害カードで敵全体にダメージ',E().every((e,i)=>h[i]-e.hp==Math.min(h[i],pow(V(pst('atk')),V(70)))),E().map((e,i)=>h[i]-e.hp))}
 bt(['aEbi']);{r1('poke','poke','dfS','poke','dfS');const L=Z.lane,f=j=>amt(L[j][0]),base=(bt([]),amt(mk('poke',0))),bd=amt(mk('dfS',0));bt(['aEbi']);r1('poke','poke','dfS','poke','dfS');const a=[0,1,2,3,4].map(j=>amt(Z.lane[j][0]));const hp=(E()[0].hp=900);A('t',0);for(let i=0;i<900&&busy;i++)await nap();ok('前へならえの笛: となりが同じ分類なら+20%(使う時も同じ数)',a[0]>base&&a[1]==a[0]&&a[2]==bd&&a[3]==base&&a[4]==bd&&900-E()[0].hp==a[0],[base,bd,a,900-E()[0].hp]);const k=mk('poke',0);k._ln=1;k.z='hand';ok('前へならえの笛: ストックのカードには効かない',amt(k)==base)}
 bt(['aMiki']);{await end();const a=[G.en,lvTop(P,'up')];await dmg(E()[0],()=>0);G.hp0=P.hp+5;G.en=6;P.st.lv={};nrFire('turnStart',{ly:'add'});ok('心眼サングラス: HPが減らなければスタミナ1とLv2増強',a.join()=='7,2'&&G.en==6&&!lvTop(P,'up'),[a,G.en])}
 bt(['aSai']);{const n=G.en;G.dFix=2;await use('korokoro',0,E()[0]);ok('黄金のフン玉: 6が出るとスタミナ1',G.en==n+1,G.en-n)}
 bt(['aNoroi']);{const e=E()[0];e.hp=5000;const a=amt(mk('poke',0));lvAdd(e,'down',1,3);lvAdd(e,'bdown',1,3);kabiAdd(e,3);const d=await dmg(e,()=>use('poke',0,e));ok('丑の刻まいり: 悪い状態3種で受けるダメージ+24%',d==rd(a*1.24),[a,d])}
 bt(['aRyuk']);{ok('底なしリュック: ストック3枠',handMax()==3&&/0\/3/.test(document.querySelector('.hand').textContent.replace(/\s/g,'')),document.querySelector('.hand')&&document.querySelector('.hand').textContent)}
 return out}],
['おまかせ版のイベント',async()=>{const out=[];const ok=(n,c,x)=>out.push((c?'OK  ':'NG  ')+n+(x!==undefined&&!c?' → '+JSON.stringify(x):''));if(!T.houshi)return ['OK  (おまかせ版だけの確認)'];
 FX.speed=Object.keys(FX.sc).find(k=>!FX.sc[k])||FX.speed;const app=()=>document.getElementById('app').innerHTML.replace(/<wbr>/g,'');
 const go=(id,o={})=>{home();PARTY=[0,1,2,3];expStart();exEnter(0);CRS.ex.t='ev';CRS.coin=o.coin!=null?o.coin:100;CRS.hp=o.hp||100;const e={id};EVT[id].op.forEach(o=>{const f=EVFX[o.fx];if(f&&f.init)f.init(e,o)});CRS.ev=e;evUI()},onMap=()=>CRS.ex.scr=='map'&&!CRS.ev,bt=t=>[...document.querySelectorAll('button')].find(b=>b.textContent.includes(t)),cls=()=>{const o=document.querySelector('.ovA,.ovK,[id^=ov]');[...document.querySelectorAll('button')].filter(b=>b.textContent.trim()=='OK').forEach(b=>b.click())};
 const NEW=['jizou','uranai','onsen','gakutai','tanuki','takara','jihanki'];ok('新しいイベント7種',NEW.every(id=>EVT[id])&&Object.keys(EVT).length==14);
 {const bad=[];NEW.forEach(id=>{go(id);const h=app().replace(/style="[^"]*"/g,'');if(/undefined|NaN|\{/.test(h))bad.push(id);EVT[id].op.forEach(o=>{if(o.fx&&!EVFX[o.fx])bad.push(id+o.fx);if(o.fx&&!EVI[o.fx]&&!EVI[o.fx+val(o.v)])bad.push(id+' 印')});go(id);evGo(EVT[id].op.length-1);if(!onMap())bad.push(id+' 去れない')});ok('表示・印・去る',!bad.length,bad)}
 {const r={win:0,draw:0,lose:0},bad=[];for(let i=0;i<90;i++){go('jizou');const n=(CRS.nr||[]).length,c=CRS.coin,h=CRS.hp;evGo(i%3);const t=CRS.ev.done[0],w=/勝ち/.test(t),d=/あいこ/.test(t),k=w?'win':d?'draw':'lose';r[k]++;if(w?CRS.nr.length!=n+1:d?CRS.coin!=c+15:CRS.hp!=h-Math.round(maxHp()*.1))bad.push(t);cls()}ok('じゃんけん地蔵: 勝ち・あいこ・負けが3分の1ずつ・結果も合う',!bad.length&&Object.values(r).every(x=>x>12),[r,bad.slice(0,3)])}
 go('jizou',{hp:3});{let k=0;while(!/負け/.test(((CRS.ev||{}).done||[''])[0])&&k++<60){go('jizou',{hp:3});evGo(0);cls()}ok('じゃんけん地蔵: 負けてもHP1は残る',CRS.hp==1,CRS.hp)}
 {const s={},bad=[];for(let i=0;i<120;i++){go('uranai');const q=[CRS.hp,CRS.coin,CRS.deck.length,(CRS.nr||[]).length],ups=CRS.deck.filter(c=>/P$/.test(c.id)).length;evGo(0);const e=CRS.ev,d=+/目は (\d)/.exec((e.done?e.done[0]:e.pick.t))[1];s[d]=(s[d]||0)+1;const n=[CRS.hp-q[0],CRS.coin-q[1],CRS.deck.length-q[2],(CRS.nr||[]).length-q[3]];
  if(d==1?n[0]>=0:d==2?n[2]!=1:d==3?n[1]!=25:d==4?n[0]!=Math.round(maxHp()*.2):d==5?!e.pick||!e.pick.skip:n[3]!=1)bad.push([d,n]);if(d==5&&/戻る/.test(app()))bad.push('5で戻れる');cls()}ok('ヤドカリ占い: 6つの目が全部出て、結果も合う',Object.keys(s).length==6&&!bad.length,[s,bad.slice(0,4)])}
 go('uranai');nrGet('namari');{let one=0;for(let i=0;i<40;i++){go('uranai');nrGet('namari');evGo(0);const e=CRS.ev;if(/目は 1/.test(e.done?e.done[0]:e.pick.t))one++;cls()}ok('ヤドカリ占い: 鉛入りサイコロを持っていると1が出ない',!one)}
 go('onsen');evGo(0);ok('温泉: 養貨30で全回復',CRS.coin==70&&CRS.hp==maxHp(),[CRS.coin,CRS.hp]);go('onsen',{coin:10});evGo(0);ok('温泉: 養貨が足りないと選べない',CRS.coin==10&&CRS.hp==100&&!CRS.ev.done);evGo(1);ok('温泉: 足だけで10%回復',CRS.hp==100+Math.round(maxHp()*.1),CRS.hp);
 go('gakutai');{const n=CRS.deck.length;evGo(0);ok('音楽隊: カードを選ぶ画面',!!CRS.ev.pick);const id=CRS.ev.pick.list[0].c.id,k=CRS.deck.filter(c=>c.id==id).length;CRS.ev.pick.on(0);ok('音楽隊: 同じカードが1枚増える',CRS.deck.length==n+1&&CRS.deck.filter(c=>c.id==id).length==k+1&&!!CRS.ev.done)}
 {go('gakutai');CRS.deck.push(mk('mission',0));evGo(0);ok('音楽隊: 唯一のカードは写せない',!CRS.ev.pick.list.some(q=>q.c.id=='mission'))}
 {const bad=[];for(let i=0;i<30;i++){go('tanuki');const n=CRS.deck.length,ra=i%3==0;if(ra)CRS.deck.unshift(mk('eternal',0));evGo(0);const j=ra?CRS.ev.pick.list.findIndex(q=>q.c.id=='eternal'):0,c0=CRS.ev.pick.list[j].c;CRS.ev.pick.on(j);const c=CRS.deck[CRS.deck.length-1];if(CRS.deck.length!=n+(ra?1:0)||c.id==c0.id||!appear(c.id,c.o)||(ra&&!RPOOL.some(r=>r.id==c.id)))bad.push([c0.id,c.id])}ok('化けダヌキ: 別のカードに変わる(レアはレアに)・枚数は同じ',!bad.length,bad.slice(0,3))}
 go('tanuki');{const n=CRS.deck.length;evGo(1);ok('化けダヌキ: 3枚まとめて',CRS.deck.length==n&&CRS.ev.done.filter(Boolean).length==3,CRS.ev.done)}
 go('takara');{const h=CRS.hp;evGo(0);ok('宝箱: HPを失ってナチュリファクト',CRS.hp==h-Math.round(maxHp()*.15)&&CRS.nr.length==1,[h,CRS.hp]);cls();go('takara',{hp:20});evGo(0);ok('宝箱: HPが足りないと選べない',CRS.hp==20&&!CRS.ev.done);evGo(1);ok('宝箱: 胞子まき2枚',CRS.deck.filter(c=>c.id=='houshi').length==2)}
 {const s={},bad=[];for(let i=0;i<150;i++){go('jihanki');const q=[CRS.hp,CRS.deck.length,JSON.stringify(CRS.fr||{})];evGo(0);if(CRS.coin!=85)bad.push('養貨');const k=CRS.hp>q[0]?'ジュース':CRS.deck.length>q[1]?'カード':JSON.stringify(CRS.fr||{})!=q[2]?'イースト菌':'はずれ';s[k]=(s[k]||0)+1}ok('自動販売機: 4種類とも出る',Object.keys(s).length==4&&!bad.length,s)}
 go('jihanki',{coin:40});evGo(0);{const b=bt('もう1回');ok('自動販売機: もう1回が出る',!!b&&!b.disabled);b.click();ok('自動販売機: もう1回で養貨がさらに減る',CRS.coin==10&&!!CRS.ev.done,CRS.coin);ok('自動販売機: 足りないと押せない',bt('もう1回').disabled);evOut();ok('進むとマップに戻る',onMap())}
 return out}],
['おまかせ版のジェム',async()=>{const out=[];const ok=(n,c,x)=>out.push((c?'OK  ':'NG  ')+n+(x!==undefined&&!c?' → '+JSON.stringify(x):''));if(!T.houshi)return ['OK  (おまかせ版だけの確認)'];
 FX.speed=Object.keys(FX.sc).find(k=>!FX.sc[k])||FX.speed;const app=()=>document.getElementById('app').textContent;
 ok('最初から10連3回分のジェムを持つ',GEM.n==3*val(GEM.ten),GEM.n);gachaStart();for(let i=0;i<3;i++)gachaRoll(10);ok('10連が3回回せる',GRES.length==10&&GEM.n==0&&Object.values(OWN).reduce((a,b)=>a+b,0)==30);ok('30回でアーキも出る',NR.some(r=>r.arch&&OWN[r.id]));gachaRoll(10);ok('4回目は回せない',GEM.n==0&&Object.values(OWN).reduce((a,b)=>a+b,0)==30);gachaUI();ok('足りない時は、もらい方が出る',/層ボスを倒すともらえます/.test(app()));
 const win=(L,t='boss')=>{expStart();CRS.ex.L=L;CRS.ex.t=t;FIGHT.t={n:'t',es:t=='boss'?spotEs('boss',L):['B']};init('t');G.es.forEach(e=>{e.hp=0;e.dead=1});G.over='勝利!';courseEnd();render()};
 let g=GEM.n;for(const L of [1,2,3]){win(L);const n=val(GEM.boss[L]);ok(L+'層の層ボスでジェム+'+n,GEM.n==g+n&&G.gm==n,[GEM.n,g]);if(L<3)ok(L+'層: 報酬の画面に出る',new RegExp('ジェム\\+'+n).test(app()),app().slice(0,80));courseEnd();ok('2回もらわない',GEM.n==g+n);g=GEM.n;
  if(L==3){for(let i=0;i<9&&!/ジェム \+50/.test(app());i++){if(G.rew)pickRew(-1);else if(G.rew2)pickRew2(-1);else if(G.scv)scDone();render()}ok('遠征クリアの画面に出る',/ジェム \+50/.test(app()),app().slice(0,200))}}
 win(1,'b');ok('雑魚戦ではもらわない',GEM.n==g&&!G.gm);
 {home();const t=saveText();GEM.n=3;loadText(t);ok('セーブに残る',GEM.n==g,GEM.n)}
 return out}],
['おまかせ版のお知らせ',async()=>{const out=[];const ok=(n,c,x)=>out.push((c?'OK  ':'NG  ')+n+(x!==undefined&&!c?' → '+JSON.stringify(x):''));if(!T.houshi)return ['OK  (おまかせ版だけの確認)'];
 const A=()=>document.getElementById('app').textContent,q=s=>[...document.querySelectorAll('#app '+s)];
 home();news();ok('新しい仲間8体が並ぶ',q('button.fd').length==8&&SPECIES.every(s=>!s.ini||(A().includes(s.n)&&A().includes(s.tx))));
 const num=(re)=>+(A().match(re)||[])[1],NEW=['zenmai','reizou','moya','buranko','chiku','oumu','shabon','nige','metro','ikari','nuke','kabuto','onion','shiki','daida','bsaru','raimon','ootori'];
 ok('敵の数が合う',num(/敵 (\d+)種/)==NEW.length&&NEW.every(k=>ENEMY[k]),A());ok('アーキの数が合う',num(/アーキ (\d+)種/)==NR.filter(r=>r.arch).length);
 const st=NR.findIndex(r=>r.id=='kagami');ok('ナチュリファクトの数が合う',num(/ナチュリファクト (\d+)種/)==NR.slice(st).filter(r=>!r.arch&&!r.tut).length,NR.slice(st).filter(r=>!r.arch&&!r.tut).length);ok('イベントの数が合う',num(/イベント (\d+)種/)==Object.keys(EVT).length-Object.keys(EVT).indexOf('jizou'));ok('ジェムの数が合う',num(/最初に(\d+)あり/)==3*val(GEM.ten));
 q('button.fd')[2].click();ok('押すと詳細が開く',CHI==9&&A().includes(ASK[9].n));document.querySelector('#app button[onclick="nwBack()"]').click();ok('戻るとお知らせに帰る',CHI==-1&&/新しい仲間/.test(A()));
 q('button.fd')[0].click();nwBack();home();team();ok('編成へ移ると、一覧が出る',/出撃する仲間/.test(A()));charaOpen(0);ok('編成から開いた詳細は、編成へ戻る',!!document.querySelector('#app button[onclick="chBack()"]'));chBack();ok('編成に戻る',/出撃する仲間/.test(A()));
 ok('編成は変わっていない',PARTY.join()=='0,1,2,3',PARTY);return out}],
/* ===== おまかせ版の確認 ここまで ===== */
];
(async()=>{const b=await chromium.launch();let ng=0;const only=ARGS.find(a=>a!=FILE&&a!='-v');
 // 各セクションは別のページなので同時に動かす(長いものは、3つ目の数だけ分けて同時に動かす)。120秒で終わらなければNG(選択待ちで止まった時など。ほかの確認と同時に走らせると遅くなるので、長めに取る)
 const run=async([name,f,pn=1,pt=0])=>{const p=await b.newPage();await p.route(u=>u.protocol!='file:',r=>r.abort());const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.goto('file://'+path.resolve(__dirname,'..',FILE));await p.waitForTimeout(300);await p.evaluate(()=>{window.NB=typeof LVCAP!='undefined'});   // NB=バフが合計で重なる版(本体)。おまかせ版は前のLvのまま
  let r,tm;try{r=await Promise.race([p.evaluate('('+f.toString()+')('+pt+','+pn+')'),new Promise((_,no)=>{tm=setTimeout(()=>no(new Error('120秒で終わらない')),120000)})])}catch(e){r=['NG  例外: '+e.message]}clearTimeout(tm);
  if(errs.length)r.push('NG  ページのエラー: '+[...new Set(errs)].slice(0,3).join(' / '));await p.close().catch(()=>{});return [name+(pn>1?' '+(pt+1)+'/'+pn:''),r]};
 for(const [name,r] of await Promise.all(SECS.filter(([n])=>!only||n.includes(only)).flatMap(([n,f,k=1])=>Array.from({length:k},(_,i)=>run([n,f,k,i]))))){
  const n=r.filter(x=>x.startsWith('NG')).length;ng+=n;console.log('== '+name+' ('+(r.length-n)+' OK / '+n+' NG)');r.filter(x=>x.startsWith('NG')||process.argv.includes('-v')).forEach(x=>console.log(x))}
 await b.close();console.log(FILE+': '+(ng?'NG '+ng+'件':'全部OK'));process.exit(ng?1:0)})();
