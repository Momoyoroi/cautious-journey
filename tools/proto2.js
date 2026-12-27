// 試作2(proto2.html)の確認と、強さの測定。 node tools/proto2.js [回数]
// 遊び方の違う頭で勝率を比べる: でたらめ / その場(1手先) / 読む(1ターンの順番) / 読む・仕込みなし / 読む・ストックなし(仕組みに意味があるかを見る)
const fs=require('fs'),path=require('path'),vm=require('vm');const src=fs.readFileSync(process.env.P2||path.resolve(__dirname,'../proto2.html'),'utf8').match(/<script id="game">([\s\S]*?)<\/script>/)[1];
const G=vm.runInThisContext('(()=>{'+src+';return {C,M,FL,newRun,do_,endTurn,scout,cost,live,at,pickOk,can2,FREE,VIEW,EN}})()'),N=+process.argv[2]||60,cl=structuredClone;
const ok=(n,c,x)=>{if(!c){console.log('NG',n,JSON.stringify(x));process.exitCode=1}else console.log('OK',n)};
{const S=G.newRun(5),set=a=>{S.lane=a.map((id,i)=>({id,o:'rei',u:900+i}));S.pile=[];S.disc=[];S.st=[];S.en=5;S.bl=0;S.es=[{id:'koro',hp:500,mhp:500,bl:0,ps:0,i:1}]},D=()=>500-S.es[0].hp,U=(k,i,p)=>G.do_(S,{k,u:900+i,t:0,p:p==null?undefined:900+p});
 ok('スタミナ5',S.en==5);set(['hit','hit','hit','hit','big','grd','grd']);U('use',1);ok('同じ種類が並んでも1枚だけ使う',D()==6&&S.en==4);
 set(['hit','grd','grd','grd','big','hit','hit']);U('use',4);ok('奥の5枚目は+2',D()==14&&S.en==1,S.en);ok('手前は仕込めない',U('boost',0)===null);
 set(['hit','grd','grd','big','hit','hit','hit']);U('boost',3);ok('仕込みは1',S.en==4);ok('2回は仕込めない',U('boost',3)===null);U('use',0);U('use',3);ok('仕込むと2倍',D()==6+28,D());
 ok('使うと仕込みは消える',S.disc.concat(S.lane).every(c=>!c.b));
 set(['roll','ram','pin','hit','hit','hit','hit']);U('stock',1);ok('ストックはコストを払う',S.en==4&&S.st.length==1);U('use',0);U('use',1);ok('ストックから0で使う',D()==12&&S.en==2,[D(),S.en]);
 set(['hit','hit','hit','pin','grd','grd','grd']);U('stock',0);U('stock',1);U('stock',2);U('use',3);ok('はり=4+3×3',D()==13,D());G.endTurn(S);ok('ターン終了でストックは捨て札へ',!S.st.length&&!S.lane.some(c=>!c));
 set(['dan','grd','grd','grd','grd','grd','big']);U('use',0,6);ok('段取り: 手前へ',S.lane[0].id=='big'&&S.en==5);
 set(['copy','grd','grd','grd','grd','big','hit']);U('use',0,5);ok('予知夢: 写しがストックへ',S.st[0].id=='big'&&S.en==4);G.do_(S,{k:'use',u:S.st[0].u,t:0});ok('写しは0で使えて消える',D()==14&&S.en==4&&S.disc.concat(S.lane).filter(c=>c.id=='big').length==1);
 set(['pow','hit','grd','gun','hit','grd','grd']);U('use',0);ok('火薬: 列の攻撃だけ仕込む',S.lane.filter(c=>c.b).length==3);
 set(['grd','grow','grd','grd','grd','grd','grd']);G.endTurn(S);G.endTurn(S);U('use',1);ok('ためばり: 2ターンで14',D()==14,D())}
const val=S=>{if(S.ph=='lose')return -1e5;if(S.ph!='battle')return 1e4+S.hp*3;let s=S.hp*2.2;S.es.forEach(e=>{if(e.hp>0)s-=e.hp+18-Math.min(e.hp,e.ps*(e.ps+1)/2)*.8});S.lane.forEach((c,i)=>{const q=G.C[c.id],w={a:5,d:4,s:4,j:-4}[q.k]*Math.max(1,q.c);s+=w*.25*(1-i*.08);if(c.b)s+=w*.85*(1-i*.05);if(c.g)s+=c.g*4});return s};
const mv=(S,o={})=>{const r=[],T=G.live(S).map(e=>S.es.indexOf(e)),us=(c)=>{const q=G.C[c.id];if(q.pick)S.lane.forEach(z=>{if(G.pickOk(S,c,z))r.push({k:'use',u:c.u,t:T[0],p:z.u})});else (q.k=='a'?T:[T[0]]).forEach(t=>r.push({k:'use',u:c.u,t}))};
 S.lane.forEach((c,i)=>{if(G.cost(S,i)<=S.en){us(c);if(!o.noS&&c.id!='jam')r.push({k:'stock',u:c.u})}if(!o.noB&&i>=G.FREE&&S.en>0&&G.can2(c))r.push({k:'boost',u:c.u})});S.st.forEach(us);return r};
const fin=S=>{if(S.ph!='battle')return val(S);const T=cl(S);G.endTurn(T);return val(T)};
const beam=o=>S=>{let F=[[S,[],0]],b=[fin(S),[]];for(let d=0;d<10&&F.length;d++){const X=[],sn=new Set();for(const [s,p] of F)for(const m of mv(s,o)){const T=cl(s);if(!G.do_(T,m))continue;const k=JSON.stringify([T.en,T.bl,T.es.map(e=>[e.hp,e.ps]),T.lane.map(c=>c.id+(c.b||'')),T.st.map(c=>c.id)]);if(sn.has(k))continue;sn.add(k);const v=fin(T),q=[...p,m];if(v>b[0]+1e-6)b=[v,q];if(T.ph=='battle')X.push([T,q,v+T.st.length*6+T.en*4])}F=X.sort((a,b)=>b[2]-a[2]).slice(0,8)}return b[1]};
const AI={でたらめ:S=>{const m=mv(S);return m.length&&Math.random()<.93?[m[Math.random()*m.length|0]]:[]},その場:S=>{let b=[],v=fin(S);mv(S).forEach(m=>{const T=cl(S);G.do_(T,m);const q=fin(T);if(q>v){v=q;b=[m]}});return b},読む:beam({}),'読む・仕込みなし':beam({noB:1}),'読む・ストックなし':beam({noS:1})};
const only=process.argv[3];for(const [nm,f] of Object.entries(AI)){if(only&&nm!=only)continue;let w=0,tu=0,bt=0,op=0,on=0;const lose={},by={},us={};for(let k=0;k<N;k++){const S=G.newRun(k*7919+3);let g=0;while(['battle','scout'].includes(S.ph)&&g++<600){if(S.ph=='scout'){G.scout(S,S.es[Math.random()*2|0].id);continue}
   const ms=f(S);if(ms.length)ms.forEach(m=>{op+=mv(S).filter(m=>m.t==null||m.t==S.es.indexOf(G.live(S)[0])).length;on++;us[m.k]=(us[m.k]||0)+1;G.do_(S,m)});if(S.ph=='battle'&&(!ms.length||nm.startsWith('読む'))){G.endTurn(S);tu++}}
  if(S.ph=='win')w++;else lose[S.fl]=(lose[S.fl]||0)+1;S.team.slice(1).forEach(o=>{const q=by[o]=by[o]||[0,0];q[1]++;if(S.ph=='win')q[0]++});bt+=S.fl}
 console.log(nm,'勝率',Math.round(w/N*100)+'%','負け',JSON.stringify(lose),'1戦のターン',(tu/bt).toFixed(1),'選べる手',(op/on).toFixed(1),'1ターンに',Object.entries(us).map(([k,n])=>k+(n/tu).toFixed(1)).join(' '),Object.entries(by).map(([k,[a,b]])=>G.M[k].n+Math.round(a/b*100)+'%').join(' '))}
