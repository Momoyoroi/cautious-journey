// 試作1(proto1.html)の確認と、強さの測定。 node tools/proto1.js [回数]
// 遊び方の違う3つの頭で勝率を比べる: でたらめ / その場で一番よい手 / 1ターン先まで並びを読む。読むほど勝てれば、考える意味がある
const fs=require('fs'),path=require('path'),vm=require('vm');const h=fs.readFileSync(path.resolve(__dirname,'../proto1.html'),'utf8');const src=h.match(/<script id="game">([\s\S]*?)<\/script>/)[1];
const G=vm.runInThisContext('(()=>{'+src+';return {C,M,FL,newRun,play,endTurn,scout,grp,cost,live,inc,ty,FREE,VIEW,BIG}})()');const N=+process.argv[2]||150;
const cl=o=>structuredClone(o),ok=(n,c,x)=>{if(!c){console.log('NG',n,x===undefined?'':JSON.stringify(x));process.exitCode=1}else console.log('OK',n)};
{const S=G.newRun(5);const set=a=>{S.lane=a.map((id,i)=>({id,o:'rei',u:900+i}));S.pile=[];S.disc=[]};S.es=[{id:'koro',hp:500,mhp:500,bl:0,ps:0,i:0}];
 const go=(a,i)=>{set(a);S.en=3;S.bl=0;S.fire=0;S.es[0].hp=500;S.es[0].bl=0;const e=G.play(S,i,0);return [500-S.es[0].hp,S.en,S.bl,e]};
 ok('1枚=6',go(['hit','grd','hit'],0)[0]==6);let r=go(['hit','hit','grd'],1);ok('2枚つながると12、スタミナ1',r[0]==12&&r[1]==2,r);r=go(['hit','hit','hit','grd'],0);ok('3枚で18',r[0]==18&&r[1]==2,r);r=go(['hit','hit','hit','hit','grd'],0);ok('4枚で大技36',r[0]==36&&r[1]==2,r);
 r=go(['grd','hit','grd','hit','grd'],3);ok('4枚目はスタミナ2',r[1]==1,r);r=go(['hit','grd','hit','hit'],1);ok('間を抜くと3枚つながる',G.grp(S,0).join()=='0,2',S.lane);
 r=go(['grd','hit','hit','hit'],3);ok('まとまりの先頭が前3枚なら、奥まで1で使える',r[1]==2,r);
 r=go(['sort','hit','grd','hit','grd','hit'],0);ok('そろえる',S.lane.slice(0,5).map(c=>c.id).join()=='hit,hit,hit,grd,grd',S.lane.map(c=>c.id));
 r=go(['roll','ram'],0);S.lane.reverse();G.play(S,S.lane.findIndex(c=>c.id=='ram'),0);ok('ころがる=今のバリア',500-S.es[0].hp==8);
 r=go(['pin','pin'],0);ok('はり2枚=7×2',r[0]==14,r);set(['pow','gun']);S.en=3;S.fire=0;S.es[0].hp=500;G.play(S,0,0);G.play(S,S.lane.findIndex(c=>c.id=='gun'),0);ok('火薬+連射=20',500-S.es[0].hp==20,S.es[0].hp);
 set(['hit','grd','hit','grd','hit','grd','hit']);S.en=0;ok('スタミナが無いと使えない',G.play(S,0,0)===null)}
const val=S=>{if(S.ph=='lose')return -1e5;if(S.ph!='battle')return 1e4+S.hp*3;let s=S.hp*2.2;S.es.forEach(e=>{if(e.hp>0)s-=e.hp+18-Math.min(e.hp,e.ps*(e.ps+1)/2)*.8});for(let i=0;i<S.lane.length;){const [a,b]=G.grp(S,i);const n=b-a+1;if(G.ty(S.lane[i])!='j')s+=(n-1)*2.5+(n>=G.BIG?4:0);i=b+1}return s};
const mv=S=>{const o=[];for(let i=0;i<S.lane.length;){const b=G.grp(S,i)[1];if(G.cost(S,i)<=S.en)S.es.forEach((e,j)=>{if(e.hp>0&&(G.ty(S.lane[i])=='a'||e===G.live(S)[0]))o.push([i,j])});i=b+1}return o};
const fin=S=>{if(S.ph!='battle')return val(S);const T=cl(S);G.endTurn(T);return val(T)};
const AI={でたらめ:S=>{const m=mv(S);return m.length?m[Math.random()*m.length|0]:null},
 その場:S=>{let b=null,v=fin(S);mv(S).forEach(m=>{const T=cl(S);G.play(T,...m);const q=fin(T);if(q>v){v=q;b=m}});return b},
 読む:S=>{const go=S=>{let v=fin(S),b=null;if(S.ph=='battle')mv(S).forEach(m=>{const T=cl(S);G.play(T,...m);const q=go(T)[0];if(q>v){v=q;b=m}});return [v,b]};return go(S)[1]}};
for(const [nm,f] of Object.entries(AI)){let w=0,tu=0,bt=0,big=0,pl=0,opt=0,on=0;const lose={},by={},hp=[0,0,0];for(let k=0;k<N;k++){const S=G.newRun(k*7919+3);let g=0;while(['battle','scout'].includes(S.ph)&&g++<900){if(S.ph=='scout'){hp[S.fl-1]+=S.hp;G.scout(S,S.es[Math.random()*S.es.length|0].id);continue}
   const m=f(S);opt+=mv(S).length;on++;if(m){const [a,b]=G.grp(S,m[0]);pl++;if(b-a+1>=G.BIG)big++;G.play(S,...m)}else{G.endTurn(S);tu++}}
  if(S.ph=='win')w++;else lose[S.fl]=(lose[S.fl]||0)+1;S.team.slice(1).forEach(o=>{const q=by[o]=by[o]||[0,0];q[1]++;if(S.ph=='win')q[0]++});bt+=S.fl}
 console.log(nm,'勝率',Math.round(w/N*100)+'%','負けた戦闘',JSON.stringify(lose),'1戦のターン',(tu/bt).toFixed(1),'大技の割合',Math.round(big/pl*100)+'%','選べる手',(opt/on).toFixed(1),'仲間別',Object.entries(by).map(([k,[a,b]])=>G.M[k].n+Math.round(a/b*100)+'%').join(' '))}
