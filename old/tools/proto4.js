// 試作4(proto4.html、手札式)の確認と、強さの測定。 node tools/proto4.js [回数] [頭の名前]
// 頭: でたらめ / その場(1手先) / 読む(1ターンの使う順番を全部試す。山札の中は知らない)
const fs=require('fs'),path=require('path'),vm=require('vm');const src=fs.readFileSync(process.env.P4||path.resolve(__dirname,'../proto4.html'),'utf8').match(/<script id="game">([\s\S]*?)<\/script>/)[1];
const G=vm.runInThisContext('(()=>{'+src+';return {C,M,newRun,use_,endTurn,scout,cost,live}})()'),N=+process.argv[2]||60,only=process.argv[3],cl=structuredClone;
const ok=(n,c,x)=>{if(!c){console.log('NG',n,JSON.stringify(x));process.exitCode=1}else console.log('OK',n)};
if(!only){const S=G.newRun(5),all=()=>S.h.length+S.pile.length+S.disc.length;let q=0;ok('5枚引く・スタミナ3・10枚',S.h.length==5&&S.en==3&&all()==10);
 const set=(...a)=>{S.h=a.map(id=>({id,o:'rei',u:9000+q++}));S.en=3;S.bl=S.fire=S.na=0;S.es=[{id:'koro',hp:500,mhp:500,bl:0,ps:0,i:1}]},D=()=>500-S.es[0].hp,U=()=>G.use_(S,S.h[0].u,0);
 set('hit','big','hit');U();U();ok('6+15、スタミナが減る',D()==21&&S.en==0);ok('スタミナが無いと使えない',U()===null);set('pow','gun');U();U();ok('火薬+連射=25',D()==25);set('roll','ram');U();U();ok('ころがる=バリア',D()==13);
 set('pin','pin','bam');U();U();U();ok('はじける=5+4×2',D()==21&&S.en==2,D());set('nap');const n=S.pile.length+S.disc.length;U();ok('2枚引く',S.h.length==2&&S.en==3);set('psn');U();S.pile=[];S.disc=['hit','hit','hit','hit','hit','hit'].map(id=>({id,o:'rei',u:9000+q++}));G.endTurn(S);ok('毒5、次は4',D()==5&&S.es[0].ps==4);ok('次のターンも5枚',S.h.length==5&&S.en==3)
 set('jam');S.disc=[];U();ok('胞子は消える',!S.disc.length)}
const val=S=>{if(S.ph=='lose')return -1e5;if(S.ph!='battle')return 1e4+S.hp*3;let s=S.hp*2.2;S.es.forEach(e=>{if(e.hp>0)s-=e.hp+18-Math.min(e.hp,e.ps*(e.ps+1)/2)*.8});return s};
const mv=S=>{const T=G.live(S).map(e=>S.es.indexOf(e)),sn=new Set(),r=[];S.h.forEach(c=>{if(G.cost(c)>S.en||sn.has(c.id))return;sn.add(c.id);(G.C[c.id].k=='a'?T:[T[0]]).forEach(t=>r.push([c.u,t]))});return r};
const fin=S=>{if(S.ph!='battle')return val(S);const T=cl(S);G.endTurn(T);return val(T)};
const AI={でたらめ:S=>{const m=mv(S);return m.length?m[Math.random()*m.length|0]:null},その場:S=>{let b=null,v=fin(S);mv(S).forEach(m=>{const T=cl(S);G.use_(T,...m);const q=fin(T);if(q>v){v=q;b=m}});return b},
 読む:S0=>{const S=cl(S0);S.pile.sort(()=>Math.random()-.5);const sn=new Map(),go=S=>{const k=S.h.map(c=>c.id).sort()+'|'+S.en+'|'+S.bl+'|'+S.fire+S.na+'|'+S.es.map(e=>e.hp+','+e.ps);if(sn.has(k))return sn.get(k);let v=fin(S)+(S.h.some(c=>c.id=='nap')?-1:0),b=null;if(S.ph=='battle')mv(S).forEach(m=>{const T=cl(S);G.use_(T,...m);const q=go(T)[0];if(q>v){v=q;b=m}});sn.set(k,[v,b]);return [v,b]};return go(S)[1]}};
for(const [nm,f] of Object.entries(AI)){if(only&&nm!=only)continue;let w=0,tu=0,bt=0,op=0,on=0;const lose={},by={};for(let k=0;k<N;k++){const S=G.newRun(k*7919+3);let g=0;while(['battle','scout'].includes(S.ph)&&g++<900){if(S.ph=='scout'){G.scout(S,S.es[Math.random()*2|0].id);continue}const m=f(S);if(m){op+=new Set(mv(S).map(m=>m[0])).size;on++;G.use_(S,...m)}else{G.endTurn(S);tu++}}
  if(S.ph=='win')w++;else lose[S.fl]=(lose[S.fl]||0)+1;S.team.slice(1).forEach(o=>{const q=by[o]=by[o]||[0,0];q[1]++;if(S.ph=='win')q[0]++});bt+=S.fl}
 console.log(nm,'勝率',Math.round(w/N*100)+'%','負け',JSON.stringify(lose),'1戦のターン',(tu/bt).toFixed(1),'選べる手',(op/on).toFixed(1),'1ターンに使う',(on/tu).toFixed(1),Object.entries(by).map(([k,[a,b]])=>G.M[k].n+Math.round(a/b*100)+'%').join(' '))}
