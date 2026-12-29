/* 自動対戦の頭(強い方): 1ターンの使い方を、まとめて先まで試して決める。ai.js の後に入れると AI.fight2(最大ターン, 幅) が使える。
   window.ALOG=(手)=>… を置いておくと、本番の手を1つずつ知らせる(ターンの終わりは null)。
   幅=1手ごとに残す道の数。使う・ストックする・ストックから使う・アクティブスキルを、スタミナが無くなるまで並べて、ターンの終わりの形が一番良い並びを選ぶ */
(()=>{const {EV,save,load,cand}=AI,S0=3.2;
const HV=c=>{const r=(window.RATE||{})[c.id]||0,co=typeof c.co=='object'?val(c.co):+c.co||0;return Math.max(3,((r+co)*(window.RATE_U||11)+S0*co)*.6)};   // ストックに置いてあるカードの値打ち
/* ターンの終わりの形の点数。EV(ai.js)に足す物:
   ・ストックに置いたカードの値打ち
   ・敵の、壊れるまで残るバリア: 削ることに、HPとほぼ同じ値打ちを付ける(付けないと、2層ボスのバリアが積み重なり、何十ターンも攻撃しなくなる)
   ・自分のバリア: 敵の3ターン分を超えて積んでも、ほとんど点数にしない(付けないと、消えないバリアをいつまでも積み続ける)
   ・長い戦い: 13ターン目から、敵のHPの重みを少しずつ上げる(守ってばかりにならないように) */
const pbE=e=>(e.pb||[]).reduce((a,q)=>a+q.n*(q.t===Infinity?.7:.2),0),LATE=12;
const EV2=()=>{let s=EV();const F=foes();if(P.hp<=0||!F.length)return s;Z.hand.forEach(c=>{s+=HV(c)});
 const late=Math.max(0,G.turn-LATE)*.03;F.forEach(e=>{s-=pbE(e)+(e.hp+pbE(e))*.75*late});
 const pb=pbSum(),ex=P.bl+pb-eTotal()-F.reduce((t,e)=>t+AI.avgAtk(e),0)*3-20;
 if(ex>0)s-=ex*(P.st.hold?.55:keepBar()*.5)+Math.min(pb,ex)*.28;return s};
const act=async a=>{if(a.k=='s'){G.msg='';await take(a.i,'h')}else{const al=G.es.find(e=>e.uid==a.t);TGX=a.t==null?null:al;G.msg='';if(a.k=='t')await take(a.i,'u');else if(a.k=='h')await useHand(a.i);else await useAsk(a.i);TGX=null}};
let TGX=null;const te=window.tpEnemy;window.tpEnemy=async(...a)=>TGX&&!TGX.dead&&alive().includes(TGX)?TGX:te(...a);
const cand2=()=>{const L=cand();if(Z.hand.length<hdN())Z.lane.forEach((l,i)=>{const c=l[0];if(!c||sealed(i)||c.allE||hasE(c,'ns')||isLab(c,'妨害'))return;if(G.en>=cost('take',c))L.push({k:'s',i,id:c.id})});return L};
const sig=()=>[P.hp,P.bl,G.en,G.es.map(e=>e.hp+'/'+e.bl+'/'+(e.dead?1:0)+JSON.stringify(e.st)).join(),JSON.stringify(P.st),Z.hand.map(c=>c.id).sort().join(),Z.lane.map(l=>l.map(c=>c.id).join('.')).join('|')].join('#');
const plan=async(W=5,D=14)=>{const s0=save(),seen=new Set();let best={v:EV2()-G.en*S0,q:[]},fr=[{s:s0,q:[]}];
 for(let d=0;d<D&&fr.length;d++){const nx=[];
  for(const f of fr){load(f.s);const cs=cand2(),k0=new Set();
   for(const a of cs){const l=a.k=='t'||a.k=='s'?Z.lane[a.i%10]:null,k=a.k+a.id+':'+a.t+':'+(l?((l[(a.i/10|0)+1]||{}).id||'')+((l[(a.i/10|0)]||{}).en||[]).join('.'):'');if(k0.has(k))continue;k0.add(k);
    window.TRYING=1;await act(a);window.TRYING=0;N++;const e=EV2(),end=e-G.en*S0,g=sig();if(!seen.has(g)){seen.add(g);nx.push({f,a,v:e+G.en*5,q:f.q.concat(a)});if(end>best.v+.3)best={v:end,q:nx[nx.length-1].q}}
    load(f.s)}}
  nx.sort((a,b)=>b.v-a.v);fr=nx.slice(0,W);for(const n of fr){load(n.f.s);window.TRYING=1;await act(n.a);window.TRYING=0;n.s=save()}}
 load(s0);return best.q};
let N=0;
const fight2=async(maxT=45,W=5)=>{let g=0;while(!G.over&&!(G.dum&&G.turn>3)&&P.hp>0&&(foes().length||G.conv)&&G.turn<=maxT&&g++<400){
  for(let n=0;n<8&&foes().length&&P.hp>0;n++){const q=await plan(W);if(!q.length)break;for(const a of q){if(!foes().length||P.hp<=0)break;if(window.ALOG)ALOG(a);await act(a);STAT[a.id]=(STAT[a.id]||0)+(a.k=='s'?0:1)}}
  if(!foes().length&&!G.conv)break;if(P.hp<=0)break;if(G.conv){await endTurn();continue}
  if(shufOK()&&!Z.deck.length&&G.shT!=G.turn){G.shT=G.turn;await shufBtn();continue}
  if(window.ALOG)ALOG(null);await endTurn()}};
Object.assign(AI,{fight2,plan,EV2,tries:()=>N})})();0
