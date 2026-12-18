// イベントスポットの画面遷移と、敵3体などの戦闘: node tools/flowtest.js (事前に python3 build.py)
const fs=require('fs'),vm=require('vm');
const html=fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8');
const m=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x=>x[1]).join('\n');
const els={};
const mk=()=>new Proxy({style:{},classList:{add(){},remove(){},toggle(){},contains(){return false}},dataset:{},innerHTML:'',textContent:'',appendChild(){},append(){},remove(){},querySelector(){return null},querySelectorAll(){return[]},closest(){return null},addEventListener(){},getBoundingClientRect(){return{}}},{get:(t,k)=>k in t?t[k]:undefined,set:(t,k,v)=>{t[k]=v;return true}});
const gid=id=>els[id]||(els[id]=mk());
const ctx={document:{getElementById:gid,querySelector:()=>null,querySelectorAll:()=>[],addEventListener(){},body:mk(),createElement:()=>mk(),elementFromPoint:()=>null},localStorage:{getItem(){return null},setItem(){}},getComputedStyle:()=>({display:'none'}),setTimeout,clearTimeout,console,Date,Math,JSON,Object,Array,Set,Proxy,Promise,__app:()=>els.app&&els.app.innerHTML};
ctx.window=ctx;vm.createContext(ctx);vm.runInContext(m,ctx);
(async()=>{
const res=await vm.runInContext(`(async()=>{
FX.speed='off';const out=[];
RNG.seed(4242);PARTY=[0,1,2,3];expStart();const e=CRS.ex;
// イベントスポットを探す
let f0=-1,i0=-1;e.M.forEach((row,f)=>row.forEach((n,i)=>{if(n.t=='ev'&&f0<0){f0=f;i0=i}}));
out.push('イベント位置(階,番) '+(f0+1)+','+(i0+1));
const mapHtml=__app();out.push('マップに❓が出る: '+mapHtml.includes('❓')+' / 凡例: '+(mapHtml.match(/⚔敵[^<]*/)||[''])[0]);
e.f=f0-1;exGo(i0);
const h=__app();out.push('イベント画面HTML: '+h);
out.push('e.t='+e.t+' e.f='+e.f+' e.i='+e.i+' G='+G);
adv();
out.push('adv後 e.f='+e.f+' e.i='+e.i+' 画面がマップ: '+__app().includes('遠征(試作)')+' 通過済みpath末尾='+JSON.stringify(e.path[e.path.length-1]));
// 詳細シート
e.sel=[f0,i0];mapUI();const sh=__app();out.push('詳細シート: '+(sh.match(/<b>[^<]*<\\/b>[^<]*<span[^>]*>[^<]*<\\/span>/)||['なし'])[0]);
// 敵3体の戦闘
for(const es of [['B','buta','buta'],['slime','buta','buta'],['cult'],['EV','LJ']]){
  CRS=null;FIGHT.q3={n:'q',es};init('q3');P.hp=99999;
  for(let t=0;t<3;t++){G.en=99;for(let l=0;l<val(CFG.cols);l++){const c=Z.lane[l][0];if(!c||(c.ops||[]).some(o=>['mv','pick'].includes(o[0])))continue;if(!alive().length)break;if(alive().length>1&&(c.ops||[]).some(o=>o[0]=='tgt'))PRE=alive()[0];await take(l,'u')}if(G.over)break;await endTurn()}
  out.push('戦闘 '+es.join('+')+' 敵数='+G.es.length+' 生存='+alive().length+' P.hp='+P.hp+' T'+G.turn+(G.over?' 終了':''));
}
return out})()`,ctx);
console.log(res.join('\n'));
})().catch(e=>console.log('ERR',e.stack.split('\n').slice(0,5).join('\n')));
