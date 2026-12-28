/* ===== カードの説明文の部品。面=戦闘画面などの短い説明(fx・22_battle_view.js)、詳細=カード詳細(cdBuild・37_card_detail.js) =====
   手書きの文は使わない。効果の部品(ops)から、ここに書いた型だけで作る。**言葉そのものは src/data/2_card/24_card_text.js の表 CTX にある(文を変える時は表だけ直す)。** 新しい部品を足したら、ef に1つ足し、CTX に言葉を足す。
   決まり(絶対共通・スレイ・ザ・スパイアの書き方): ①文は [本文,動詞] の組で作り、効果1つにつき1文。文末は「。」。複数の効果は改行で並べる(「、」でつながない)。消滅・誘爆などの付与は、最後の行に「消滅。」の形で書く。②良い効果は「得る」、悪い効果とカード・付与の追加は「付与する」/「加える」(「付ける」は使わない)。
   ③量も枚数も回数も算用数字。④対象の言葉: 自パーティ・敵・敵全体・フィールド全体・フィールド○段目・捨て札・山札・ストックのカード。⑤「ランダム」は、ランダムな時だけ書く(選択式は書かない)。
   ⑥並び=ダメージ→バリア→回復→状態→追加効果。⑦バフ・デバフ6種は「Lv2弱化を1ターン分付与する」「Lv1増強を3ターン分得る」。前の効果と対象が同じなら対象は省く。同じ種類・同じターンが続く時は「Lv1・2・3・4被ダメージ増加をそれぞれ1ターン分」とまとめる。
   ef が返す { p=[本文,動詞], d=詳細だけで使う文(省略ならpの文), s=詳細だけに付ける補足の行 } */
const LVE=CTX.LV種類;   // 詳細の計算式に出す、6種の効く量の名前と符号(表 CTX)
const tf=(s,o={})=>s.replace(/\{([^{}]+)\}/g,(m,k)=>k in o?o[k]:m),tp=(p,o)=>[tf(p[0],o),tf(p[1],o)];   // 表の言葉の { } に値を入れる(tp=[本文,動詞]の組)
const ph=p=>p[0]+p[1]+CTX.文末,kuten=s=>s&&!s.endsWith(CTX.文末)?s+CTX.文末:s,kwLines=c=>[...new Set((c.en||[]).map(k=>ENCH[k]?ENCH[k].n:k))].map(n=>tf(CTX.付与行,{名前:n}));
const lvGroup=ops=>{const o=[];ops.forEach(q=>{const p=o[o.length-1];if(q[0]=='lv'&&p&&p[0]=='lv'&&p[1]==q[1]&&p[3]==q[3]&&p[4]==q[4])p[2]=[].concat(p[2],q[2]);else o.push(q[0]=='lv'?[...q]:q)});return o};   // 同じ種類・同じターン・同じ対象のLv付与を、文の上でまとめる(実際の処理はそのまま)
const staN=()=>Math.max(1,(G&&G.ovEn)||(G?G.en+(G.pc||0):1));   // 払う前のスタミナ(実力行使の中のコストALLは8)
const staSync=c=>{if(!G||!c.ops)return;const a=c.ops.find(q=>q[0]=='staPw'),b=c.ops.find(q=>q[0]=='staMul');if(a)c.pw=[V(rd(a[1]/staN()))];else if(b)c.pw=[V(rd(b[1]*staN()))]};   // 炎の刃角・ワン・マガジンは、今のスタミナでの威力に更新してから現在ダメージを出す
const polF=c=>G&&G.pas&&!G.polDone&&c&&c.k!='big'&&!c.pas?G.pas.filter(p=>p.id=='polish').reduce((a,p)=>a*p.pw,1):1;   // 恒久研磨: 毎ターン最初にプレイするカードの技威力(重ねると掛け算)
const centiOn=c=>!!(G&&G.pas&&c&&isLab(c,'通常攻撃')&&G.pas.some(p=>p.id=='centi')),effTg=(x,t)=>centiOn(x.c)&&(t||'敵')=='敵'?'敵全体':t;   // ムカデ足: 通常攻撃ラベルは全体攻撃
const blkPlayed=(c,k)=>pow(V(statv(c.o,'def')),V(k*((G&&G.p3)||0)),val(CFG.bmul)*barBox(P)*polF(c));   // 世紀の逃避行
const hitTg=(q,c)=>effTg({c},q[1])||'敵';
const tgPre=g=>CTX.対象[g]||'';
const hitP=(q,c)=>{const n=typeof q[2]=='number'?q[2]:1;return c.blm?tp(CTX.hitBlm,{数:amt(c),割合:rd(val(c.blm)*100)}):tp(CTX.hit,{対象:tgPre(hitTg(q,c)),数:amt(c),回数:n>1?tf(CTX.回数,{回:n}):''})};
const balP=(k,c)=>tp(k=='blockKeep'?CTX.blockKeep:CTX.block,{数:amt(c,true)});
const healP=c=>c.hl!=null?tp(CTX.heal,{数:rd(maxHp()*c.hl/100)}):tp(CTX.healB,{割合:val(c.healB)});
const lvP=(q,prev)=>{const tg=q[4]||'パーティ',Ls=[].concat(q[2]),nm=tf(CTX.lv,{Lv:Ls.join(CTX.lvまとめ),名前:LVN[q[1]],それぞれ:Ls.length>1?CTX.lvそれぞれ:'',ターン:q[3]});
 if(LVGOOD[q[1]]&&tg=='パーティ')return [nm,CTX.lv良い];return [(tg==prev&&tg=='敵'?'':tf(CTX.lv対象,{対象:tg=='パーティ'?CTX.自パーティ:tg}))+nm,CTX.lv悪い]};   // prev=直前のダメージの対象。1文ずつ分けるので、省くのは選んだ敵1体と同じ時だけ(敵全体・ランダムは毎回書く)
const hitTx=(q,c)=>ph(hitP(q,c)),balTx=(k,c)=>ph(balP(k,c)),healTx=c=>ph(healP(c)),lvTx=q=>ph(lvP(q));
const ef=(q,c,qi=0,hi=-1,add=()=>{})=>{const k=q[0],R=(p,s,d)=>({p,s,d});
 if(['tgt','hit','block','blockKeep','heal','lv','staPw'].includes(k))return null;   // 基本効果(ダメージ・バリア・回復・状態)と、対象・威力の部品は、ここでは文にしない
 if(k=='hitD')return R(null,CTX.hitD補足);
 if(k=='staMul')return R(null,tf(CTX.staMul補足,{割合:q[1]}));
 if(k=='add'){if(q[1]=='junk')add('デブリ');return R(tp(CTX.add,{カード:T[q[1]].n,枚:q[2]||1}))}
 if(k=='mv')return R(CTX.mv,CTX.mv補足);
 if(k=='repeat')return R(CTX.repeat,CTX.repeat補足,CTX.repeat詳細);
 if(k=='pick'){const lb=q[1]=='*'||q[1]=='コモン'?'':tf(CTX.pickラベル,{ラベル:q[1]}),n=Math.floor(nv(q[2]));return q[5][0]=='toDeck'?R(tp(CTX.pick山札,{ラベル:lb,枚:n}),q[1]=='コモン'?CTX.pick山札補足:''):R(tp(CTX.pick捨て,{ラベル:lb,枚:n}))}
 if(k=='spPt')return R(tp(CTX.spPt,{名前:T[SP[q[1]]].n,数:q[2]}));
 if(k=='st')return q[1]=='disc'?R(tp(CTX.disc,{数:q[2]}),CTX.disc補足):R(tp(CTX.st,{名前:q[1]}));
 if(k=='enNext'){add('スタミナ(E)');return R(tp(CTX.enNext,{数:q[1]}),CTX.enNext補足)}
 if(k=='gainEn'){add('スタミナ(E)');return R(tp(CTX.gainEn,{数:q[1]}))}
 if(k=='hpCost')return R(tp(CTX.hpCost,{割合:q[1],数:rd(maxHp()*q[1]/100)}));
 if(k=='halve')return R(CTX.halve,hi>=0&&qi<hi?CTX.halve前:CTX.halve後);
 if(k=='shuf'){add('シャッフル');return R(CTX.shuf,CTX.shuf補足)}
 if(k=='pass'){add('パッシブ');const nt=CTX.pass補足;
  if(q[1]=='chain')return R(tp(CTX.chain,{数:pow(V(statv(c.o,'atk')),V(q[2]),mulBox(P,null))}),nt);
  if(q[1]=='fade')return R(tp(CTX.fade,{数:pow(V(statv(c.o,'def')),V(q[2]),val(CFG.bmul)*barBox(P))}),nt);
  if(q[1]=='polish')return R(tp(CTX.polish,{倍:q[2]}),CTX.polish補足);
  if(q[1]=='centi')return R(CTX.centi);
  if(q[1]=='strings')return R(CTX.strings,CTX.strings補足);
  return R(tp(CTX.passその他,{名前:q[1]}))}
 if(k=='nx'){add('盟約');return R(tp(CTX.nx,{割合:pct(val(NEXT[q[1]].mul)),回:q[2]}))}
 if(k=='put'){add('使い捨て');return R(tp(CTX.put,{段:q[3],カード:T[q[1]].n,枚:q[2]}),CTX.put補足)}
 if(k=='ench'){const e=ENCH[q[1]],nm=ENN[q[1]]||e.n;add(nm);return R(tp(CTX.ench,{場所:q[2]=='全'?CTX.ench全:tf(CTX.enchランダム,{枚:q[2]}),名前:nm,ターン:e.dur?tf(CTX.enchターン,{ターン:e.dur}):''}))}
 if(k=='ifTurn'){const o=q[2];return o[0]=='pwRate1'?R(tp(CTX.ifTurn威力,{ターン:q[1],割合:o[1]}),CTX.ifTurn威力補足):R(tp(CTX.ifTurn,{ターン:q[1],名前:o[0]}))}
 if(k=='endSt')return R(tp(CTX.endSt,{名前:q[1]}));
 if(k=='later')return R(tp(CTX.later,{数:amt(c,true)}));
 if(k=='blockPlayed')return R(G?tp(CTX.blockPlayed,{数:blkPlayed(c,q[1])}):tp(CTX.blockPlayed外,{数:pow(V(statv(c.o,'def')),V(q[1]),val(CFG.bmul)*barBox(P)*polF(c))}),tf(CTX.blockPlayed補足,{数:q[1]}));
 if(k=='dot')return R(tp(CTX.dot,{数:amt(c),ターン:q[1]}),CTX.dot補足);
 if(k=='purge')return R(tp(CTX.purge,{ラベル:q[1]}));
 if(k=='playAll')return R(tp(CTX.playAll,{ラベル:q[1]}),CTX.playAll補足);
 if(k=='playRow1')return R(CTX.playRow1,CTX.playRow1補足);
 return R(null,null,tf(CTX.不明,{名前:k,引数:q.slice(1).join(',')}))};   // 型が無い部品は、面には出さず、詳細に部品名を出す(ef に型を足す合図)
