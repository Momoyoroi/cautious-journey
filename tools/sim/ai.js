/* 自動対戦の頭: 1手先を全部試して、いちばん良い手を選ぶ。window.AI に入れる */
(()=>{const OFF=Object.keys(FX.sc).find(k=>!FX.sc[k]);FX.speed=OFF;render=()=>{};   // 画面は描かない(速くするため)
let TG0=null,PASV0={matsudai:28,tenshu:40,mizubori:35,heitai:35,tebyoushi:35,hobukuro:6,kinshi:14,shikke:35,gomiya:20,tairyo:40,haba:25,tsuki:22,chain:30,strings:25,polish:35,devil:30,outr:25,eternal:20,nikka:32,nori:26,oyahole:24,erutorio:28,jime:34,okimi:16,shimi:28,moya:24,mawari:34,tana:14,chiritsumo:14,juuyaku:24,shinki:22,katami:18,kichomen:34,dannetsu:32,shiodamari:26,nokori:30,otaki:12,antis:14,yoi:16};
const AK=o=>typeof askOf=='function'?askOf(o):ASK[o];   // キャラ番号のアクティブスキル(前の版は番号で直接引く)
window.tpEnemy=async()=>TG0&&!TG0.dead&&alive().includes(TG0)?TG0:alive().slice().sort((a,b)=>a.hp-b.hp)[0];
window.tpCard=async(m,a,c)=>a.length?0:null;window.choose=async(m,o)=>o[0]&&o[0].v;window.pair2=async()=>'x';window.upCf=async()=>1;window.tpMulti=async(m,a,n)=>Array.from({length:Math.min(n,a.length)},(_,i)=>i);
const cln=o=>structuredClone(o);
/* 状態をまるごと写す(敵の部下などの参照もそのまま保たれる)。敵パーティの代理 m.v は写せないので、先に消す(次に使う時に、ゲームが作り直す) */
const save=()=>{(G.es||[]).forEach(e=>(e.members||[]).forEach(m=>{delete m.v}));return {s:cln({P,G:{...G,q:[]},Z,C:CRS&&{coin:CRS.coin,nrc:CRS.nrc,plays:CRS.plays,kl:CRS.kl,hp:CRS.hp,mh:CRS.mh,wn:CRS.wn},R:RUN}),r:RNG.s,u:UID,x:window.AIX?AIX.save():0}};   // AIX=遠征を通しで遊ぶ時(exp.js)に、遠征の状態(デッキ・ナチュリファクトなど)も写す
const load=k=>{const s=cln(k.s);P=s.P;G=s.G;Z=s.Z;if(CRS)Object.assign(CRS,s.C);RUN=s.R;RNG.s=k.r;UID=k.u;if(k.x)AIX.load(k.x)};
const avgAtk=e=>{const a=(e.members||[e]).reduce((t,m)=>{const L=(m.acts||[]).filter(x=>x.ops&&x.ops.length);if(!L.length)return t;return t+L.reduce((u,x)=>u+x.ops.reduce((w,q)=>w+(q[0]=='hit'&&q[1]=='パーティ'&&(q[3]!=null||x.pw)?(()=>{try{return eDmg(m,q,x)*(typeof q[2]=='number'?q[2]:1)}catch(e){return 0}})():0),0),0)/L.length},0);return a};
/* 本体(index3)に無い部品は、0 を返す代わりを置く。バフが合計で重なる版(LVCAP がある)は、残り6ターンぶんの合計(上限つき)で評価する */
if(typeof pasN=='undefined')window.pasN=()=>0;if(typeof kabiN=='undefined')window.kabiN=()=>0;if(typeof atkPlan=='undefined')window.atkPlan=()=>1;if(typeof SWN=='undefined')window.SWN=()=>0;
const lvS=(o,k,f)=>{const a=(o.st.lv||{})[k]||[];if(typeof LVCAP=='undefined'||!LVCAP[k])return a.reduce((m,x)=>Math.max(m,x.L*Math.min(6,x.t===Infinity?6:x.t)),0)*f;
 let s=0;for(let i=1;i<=6;i++){const w=a.filter(x=>x.t>=i);if(w.length)s+=Math.max(Math.min(LVCAP[k],w.reduce((m,x)=>m+x.L,0)),...w.map(x=>x.L))}return s*f};
/* 瘴気: この先6ターンで受ける分(敵のHPを超えない) / 理力: 残しておくと後で使える分(7より上はほとんど数えない) */
const shoF=e=>{if(typeof shoN=='undefined')return 0;let n=shoN(e),s=0;const m=6*shoTimes();for(let i=0;i<m&&n>0;i++){s+=n*(1-i/m*.5);n-=shoDec(n)}return Math.min(e.hp*.85,s)},riF=()=>typeof riN=='undefined'?0:Math.min(4,riN())*7+Math.max(0,Math.min(8,riN())-4)*4+Math.max(0,riN()-8)*.5+(G.enL||[]).reduce((a,q)=>a+q.n*q.t*4.2,0)+((G.rch||1)-1)*Math.min(3,G.en)*2.4+['arukana','eichi'].reduce((a,k)=>a+((G.uc||{})[k]||0)%3*2.2,0)+(P.bl+pbSum()>=eTotal()?(G.grd||[]).reduce((a,q)=>a+q.pw*.15*.75*alive().filter(atkPlan).length,0):0);
const EV=()=>{if(P.hp<=0)return -1e6;const es=foes(),inc=eTotal(),bar=P.bl+pbSum(),hold=P.st.hold||pasN('tenshu')?.55:typeof keepBar=='function'?keepBar()*.5:0;let s=P.hp-(typeof eLoss=='function'?eLoss():Math.max(0,inc-bar))+Math.max(0,bar-inc)*(.06+hold)+pbSum()*.3;
 es.forEach(e=>{const at=avgAtk(e),k=kabiN(e),dot=(e.st.dot||[]).reduce?0:0;const fu=(k?Math.min(e.hp*.7,k*3.2+4):0)+shoF(e);s-=(e.hp-fu)*.75+Math.min(e.bl,60)*.1+at*1.6;s+=lvS(e,'ddown',2.6)+lvS(e,'down',at*.075)+lvS(e,'bdown',.3)});
 if(typeof trOf=='function')es.forEach(e=>{if(trOf(e,'hole')&&e.holeT==G.turn&&G.en>0)s+=9});
 if(!es.length&&!G.conv)s+=400;
 es.forEach(e=>{if((ENEMY[e.id]||{}).conv)s-=300});   // 倒すと別の敵に変わるボス: 倒すことに値打ちを付ける(付けないと、とどめを刺さずに何十ターンも引き延ばす)
 s+=(P.st.xd||0)*(typeof xdN=='undefined'&&!(typeof OPX!='undefined'&&OPX.kabi)?.8:9)+lvS(P,'up',4)+lvS(P,'dred',2)+lvS(P,'bup',2)-lvS(P,'ddown',2.2)-lvS(P,'down',3)-lvS(P,'bdown',1.5)-lvS(P,'fatigue',5);
 s-=(P.st.enNx||0)*6;(G.pas||[]).forEach(p=>{s+=PASV0[p.id]||22});
 (G.echo||[]).forEach(q=>{s+=Math.min(q.v,60)*.55});(P.st.ret||[]).forEach(v=>{s+=v*.7*es.filter(atkPlan).length});
 const jam=[Z.deck,Z.disc,...Z.lane,...Z.up].flat().filter(c=>isLab(c,'妨害')).length;s-=jam*2.2;s+=(G.dFix||0)*4;s-=P.st.noOff?0:0;
 PARTY.forEach(o=>{if(AK(o))s+=Math.min(val(AK(o).need),RUN.ask[o]||0)*1.6});
 if(G.cut)s+=Math.min(2,Z.lane.filter(l=>l[0]&&!l[0].allE&&cost('take',l[0])>=1&&val(l[0].co)>1).length)*G.cut*3;   // 大盤振る舞い: この後に使えるコスト2以上のカードの分
 s+=riF();s+=(P.st.disc||0)*4.5+G.en*3.2;return s};
const doAct=async a=>{TG0=a.t==null?null:G.es.find(e=>e.uid==a.t);G.msg='';if(a.k=='t')await take(a.i,'u');else if(a.k=='p')await useAsk(a.i);else if(a.k=='h')await useHand(a.i);TG0=null};
const cand=()=>{const L=[],al=alive();const RN=typeof rchN=='undefined'?1:rchN();Z.lane.forEach((l,li)=>{for(let r=0;r<l.length;r++){const c=l[r],i=li+r*10;if(!c||r>=(typeof rchOf=='function'?rchOf(c):RN)||sealed(li)||!canUse(c)||typeof dryN!='undefined'&&dryN(c))continue;const co=cost('take',c);if(c.allE?G.en<1:G.en<co)continue;const tg=(c.ops||[]).some(q=>q[0]=='tgt'||q[0]=='playOff'||q[0]=='playRow1')&&al.length>1;(tg?al:[null]).forEach(e=>L.push({k:'t',i,t:e&&e.uid,id:c.id}))}});
 PARTY.forEach(o=>{const a=AK(o);if(a&&(RUN.ask[o]||0)>=val(a.need)){const tg=al.length>1&&(T[a.card].ops||[]).some(q=>q[0]=='tgt');(tg?al:[null]).forEach(e=>L.push({k:'p',i:o,t:e&&e.uid,id:a.card}))}});
 if(window.AIX)Z.hand.forEach((c,i)=>{if(!canUse(c)||typeof dryN!='undefined'&&dryN(c))return;const tg=(c.ops||[]).some(q=>q[0]=='tgt')&&al.length>1;(tg?al:[null]).forEach(e=>L.push({k:'h',i,t:e&&e.uid,id:c.id}))});return L};   // ストックのカードを使う手は、遠征を通しで遊ぶ時だけ(前に測った数字とくらべられるように)
let SW=0;
const step=async()=>{const s0=save(),v0=EV();let best=null,bv=.4;const seen=new Set();for(const a of cand()){const k=a.id+':'+a.t+':'+(['hasami','mannaka','sumikko','seiretsu','yokoichi','gomoku','okunote','okunoteP'].includes(a.id)?a.i:'');if(seen.has(k))continue;seen.add(k);window.TRYING=1;await doAct(a);window.TRYING=0;SW++;const v=EV()-v0;load(s0);{const q=VAL[a.id]=VAL[a.id]||{n:0,s:0,m:-99};q.n++;q.s+=v;q.m=Math.max(q.m,v)}if(v>bv){bv=v;best=a}}
 if(!best)return false;await doAct(best);STAT[best.id]=(STAT[best.id]||0)+1;return true};
window.STAT={};window.VAL={};
/* 1戦: 勝てば true。maxT ターンで打ち切り */
const battle=async(es,maxT=25)=>{FIGHT.t={n:'t',es:setEs(es)};init('t');await fight(maxT);const ok=P.hp>0&&!foes().length&&!G.conv;return {ok,hp:P.hp,t:G.turn}};
/* 始まっている戦闘を、終わるまで進める */
const fight=async(maxT=25)=>{let g=0;while(!G.over&&!(G.dum&&G.turn>3)&&P.hp>0&&(foes().length||G.conv)&&G.turn<=maxT&&g++<400){
  let n=0;while(n++<40&&foes().length&&P.hp>0&&await step());
  if(!foes().length&&!G.conv)break;if(P.hp<=0)break;
  if(G.conv){await endTurn();continue}
  if(shufOK()&&!Z.deck.length&&G.shT!=G.turn){G.shT=G.turn;await shufBtn();continue}
  await endTurn()}};
/* カードの見積もり: 今の場面の1段目に1枚ずつ置いて、使った時の伸びを測る(終わったら元に戻す)。ids=カードの番号 / own(id)=持ち主 */
const rate=async(ids,own)=>{const o={},s0=save();for(const id of ids){const c=mk(id,own(id));Z.lane[2][0]=c;c.z='lane';c.col=2;const v0=EV(),al=alive();let b=-99;if(canUse(c)&&!(typeof dryN!='undefined'&&dryN(c))){const tg=(c.ops||[]).some(q=>['tgt','playOff','playRow1'].includes(q[0]))&&al.length>1;for(const e of tg?al.map(x=>x.uid):[null]){const s1=save();window.TRYING=1;await doAct({k:'t',i:2,t:e});window.TRYING=0;b=Math.max(b,EV()-v0);load(s1)}}o[id]=b;load(s0)}return o};
window.AI={battle,fight,rate,EV,step,save,load,cand,avgAtk};window.SWN=()=>SW})();0
