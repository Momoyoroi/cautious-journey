// 前の版で作ったセーブを、今の版で読んで、中身が同じかを比べる(表の形・カード・味方を変えた時に)
// 使い方: node tools/oldsave.js [前の版]      前の版=Gitの版(何も書かなければ HEAD)か、ファイル
const {chromium}=require('playwright'),path=require('path'),fs=require('fs'),os=require('os'),cp=require('child_process');
const D=path.resolve(__dirname,'..'),A=process.argv[2]||'HEAD',F2='index3.html';let T='';
const F1=A.endsWith('.html')?path.resolve(D,A):(T=fs.mkdtempSync(path.join(os.tmpdir(),'old-')),fs.writeFileSync(path.join(T,'b.html'),cp.execFileSync('git',['show',A+':'+F2],{cwd:D,maxBuffer:1<<26})),path.join(T,'b.html'));
const info=()=>({party:PARTY.map(i=>CH[i].n+'/'+['hp','atk','def'].map(q=>val(CH[i][q])).join('-')+'/Lv'+grLv(i)+'/星'+(CH[i].star||0)),deck:CRS.deck.map(c=>c.id+(c.o==null?'':'@'+CH[c.o].n)+(c.rmE&&c.rmE.length?'-'+c.rmE:'')),ask:RUN.ask,hp:CRS.hp,coin:CRS.coin,xp:GR.xp,np:PARTY.map(i=>grNp(i)),nr:CRS.nr,own:OWN,layer:CRS.ex&&[CRS.ex.L,CRS.ex.f]});
(async()=>{const b=await chromium.launch(),er=[];const pg=async f=>{const p=await b.newPage({viewport:{width:844,height:390}});p.on('pageerror',e=>er.push(e.message));await p.route(/^https?:/,r=>r.abort());await p.goto('file://'+f);await p.waitForTimeout(250);await p.addScriptTag({content:'window.__info='+info});return p};
 const a=await pg(F1),S=await a.evaluate(()=>{const get=(id,up)=>gainInd({id,n:ENEMY[id].n,up:{hp:up,atk:up,def:up},tr:[],star:up>8?3:0});G=null;CRS=null;const n=get('nemu',10);get('buta',5);const e=get('EV',14);get('koro',0);PARTY=[1,n,e,3];GR.xp=1e6;for(let i=0;i<5;i++)grLvUp(n);grCdUp(1,'poke');OWN.whetstone=2;expStart();CRS.coin=77;CRS.hp-=30;nrGet('papiyo',null);CRS.ex.scr='map';RUN.ask={1:5};return {t:saveText(),i:__info()}});
 const c=await pg(path.join(D,F2)),R=await c.evaluate(t=>({ok:loadText(t),i:__info(),scr:SCR}),S.t),J=JSON.stringify;let ng=er.length+(R.ok?0:1);
 for(const k in S.i)if(J(S.i[k])!=J(R.i[k])){ng++;console.log('違う '+k+'\n  前 '+J(S.i[k])+'\n  今 '+J(R.i[k]))}
 er.forEach(e=>console.log('エラー '+e));console.log(ng?'NG '+ng+'件(数値や名前をわざと変えた時は、違って当たり前)':'全部OK: '+A+' のセーブを今の版で読んで、中身が同じ');await b.close();if(T)fs.rmSync(T,{recursive:true});process.exitCode=ng?1:0})();
