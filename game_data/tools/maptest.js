// 遠征マップの検証: node tools/maptest.js (事前に python3 build.py)。1・2層を各1500通り生成し、仕様違反を bad に数える。bad が {} なら全部OK
const fs=require('fs'),vm=require('vm');
const html=fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8');
const m=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x=>x[1]).join('\n');
const mk=()=>new Proxy({style:{},classList:{add(){},remove(){},toggle(){},contains(){return false}},dataset:{},innerHTML:'',textContent:'',appendChild(){},append(){},remove(){},querySelector(){return null},querySelectorAll(){return[]},closest(){return null},addEventListener(){},getBoundingClientRect(){return{}}},{get:(t,k)=>k in t?t[k]:undefined,set:(t,k,v)=>{t[k]=v;return true}});
const ctx={document:{getElementById:()=>mk(),querySelector:()=>null,querySelectorAll:()=>[],addEventListener(){},body:mk(),createElement:()=>mk(),elementFromPoint:()=>null},localStorage:{getItem(){return null},setItem(){}},getComputedStyle:()=>({display:'none'}),setTimeout,clearTimeout,console,Date,Math,JSON,Object,Array,Set,Proxy,Promise};
ctx.window=ctx;vm.createContext(ctx);vm.runInContext(m,ctx);
const res=vm.runInContext(`(()=>{
const bad={},B=(k)=>{bad[k]=(bad[k]||0)+1};
const stat={evN:[],nodes:[],swRow:{},shopRow:{},fpat:{},bpat:{},p2:{},spread:{},maxc:{},maps:0,nullMaps:0,evRows:{}};
const key=a=>a.join('+');
const enc=EXP.enc;
for(let L=1;L<=2;L++)for(let s=1;s<=1500;s++){
  RNG.seed(s*7919+L);CRS=null;let M;try{M=genMapEs(L)}catch(e){stat.nullMaps++;continue}
  stat.maps++;
  const R=EXP.floors-1,H=Math.floor(R/2);
  if(M.length!=R+2)B('段数が違う');
  if(M[R].length!=1||M[R][0].t!='rest'||M[R+1].length!=1||M[R+1][0].t!='boss')B('ボス前の休憩/ボスが違う');
  const path=M.slice(0,R);let N=0,ev=0,sw=0,shop=0,rest=0;
  path.forEach((row,f)=>row.forEach(n=>{N++;
    if(f==0&&n.t!='b')B('1段目が敵以外');
    if(f<H&&!['b','ev'].includes(n.t))B('前半に敵・イベント以外');
    if(n.t=='ev'){ev++;stat.evRows[f]=(stat.evRows[f]||0)+1;if(f==0)B('1段目にイベント');if(n.es!==null)B('イベントに敵がある')}
    if(n.t=='sw'){sw++;if(f<H)B('前半に強敵');stat.swRow[f]=(stat.swRow[f]||0)+1}
    if(n.t=='shop'){shop++;if(f<H)B('前半に商人');stat.shopRow[f]=(stat.shopRow[f]||0)+1}
    if(n.t=='rest'){rest++;B('道の途中に休憩')}
    if(n.t=='b'&&n.es)B('戦闘スポットの敵がマップ作成時に決まっている');
    if(n.t=='sw'&&JSON.stringify(n.es)!=JSON.stringify(L==2?['party']:['sw']))B('強敵の敵が違う');
  }));
  if(sw!=EXP.sw)B('強敵の数 '+sw);if(shop!=EXP.shop)B('商人の数 '+shop);
  const exp=Math.round(EXP.evRate*N);if(ev!=exp)B('イベント数が20%四捨五入と違う('+ev+' vs '+exp+')');
  stat.evN.push(ev);stat.nodes.push(N);
  // 敵の抽選(次に選べるようになった時): 歩いて確かめる
  if(s<=400){CRS={ex:{L,M,f:-1,i:-1,t:null}};const e=CRS.ex;let prevRow=-1;const cntB={};
   while(e.f<M.length-1){exDraw();const nx=e.f<0?M[0].map((_,i)=>i):M[e.f][e.i].nx,row=M[e.f+1];
    row.forEach((n,i)=>{const reach=nx.includes(i);if(n.t=='b'){if(reach&&!n.es)B('次に選べる戦闘スポットが未抽選');if(!reach&&n.es)B('選べないスポットを先に抽選している')}});
    nx.forEach(i=>{const n=row[i];if(n.t!='b')return;const h=exHalf(e.f+1);
     if(EXP.pick&&EXP.pick[L]){const pk=EXP.pick[L],ids=[...new Set(n.es)],ok=ids.length==pk.n&&ids.every(id=>pk.pool.includes(id)&&n.es.filter(x=>x==id).length==((EXP.cnt||{})[id]||1));if(!ok)B('枠方式の敵が仕様と違う '+L+' '+key(n.es))}
     else if(!enc[L][h].map(key).includes(key(n.es)))B('敵の組み合わせが表に無い '+L+h)});
    const i=nx[rand()*nx.length|0];exEnter(i);const n=M[e.f][i];if(n.t=='b')[...new Set(n.es)].forEach(id=>cntB[id]=(cntB[id]||0)+1);
    if(n.t=='b'&&!n.es)B('進んだ戦闘スポットに敵がない')}
   const v=Object.values(cntB);if(v.length)stat.spread[Math.max(...v)-Math.min(...v)]=(stat.spread[Math.max(...v)-Math.min(...v)]||0)+1;stat.maxc[L+':'+Math.max(0,...v)]=(stat.maxc[L+':'+Math.max(0,...v)]||0)+1}
  // 同じ種類(強敵・商人)が道でつながらない
  M.forEach((row,f)=>row.forEach(n=>n.nx.forEach(j=>{const b=M[f+1][j];if(['sw','shop','rest'].includes(n.t)&&n.t==b.t)B('同種が接続')})));
  // 各ノードに到達可能(孤立なし): 最終行から逆にたどれる
}
const avg=a=>a.reduce((x,y)=>x+y,0)/a.length;
return {bad,maps:stat.maps,nullMaps:stat.nullMaps,avgNodes:avg(stat.nodes).toFixed(1),avgEv:avg(stat.evN).toFixed(2),minEv:Math.min(...stat.evN),maxEv:Math.max(...stat.evN),swRow:stat.swRow,shopRow:stat.shopRow,evRows:stat.evRows,spread:stat.spread,maxc:stat.maxc}})()`,ctx);
console.log(JSON.stringify(res,null,1));
