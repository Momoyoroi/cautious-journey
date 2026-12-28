// 試作2の画面の確認: 6つの大きさで最後まで遊び、エラーとはみ出しを探す。 node tools/proto2_ui.js [画像の保存先]
const {chromium}=require('playwright'),path=require('path');const D=process.argv[2],er=[];
const one=async(b,w,h)=>{const p=await b.newPage({viewport:{width:w,height:h},hasTouch:true}),E=m=>er.push(w+' '+m);p.on('pageerror',e=>E(e.message));await p.goto('file://'+path.resolve(__dirname,'../proto2.html'));
 const chk=async n=>{await p.waitForTimeout(350);if(D&&(w==734||w==390))await p.screenshot({path:D+'/p2_'+w+'_'+n+'.png'});(await p.evaluate(()=>{const s=document.getElementById('st').getBoundingClientRect(),o=[];
  document.querySelectorAll('.cd:not(.go),.b,.fe,.me,.op,.pg h1,.ru div,.pl,.sc1,.inf').forEach(e=>{const r=e.getBoundingClientRect();if(r.left<s.left-1||r.right>s.right+1||r.top<s.top-1||r.bottom>s.bottom+1)o.push('外 '+e.className+' '+e.textContent.slice(0,12));if(e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1)o.push('文字 '+e.className+' '+e.textContent.slice(0,20))});return o})).forEach(o=>E(n+' '+o))};
 const idle=()=>p.waitForFunction(()=>!busy);
 await chk('0最初');await p.tap('text=/^遊ぶ$/');
 await p.evaluate(()=>{S.lane=['hit','dan','big','grd','hit','big','copy'].map(id=>mkC(S,id,'rei'));sel=0;draw()});await chk('1戦闘');
 await p.tap('.cd >> nth=5');await chk('2奥を選ぶ');await p.tap('text=/^仕込む/');await idle();if(!await p.evaluate(()=>S.lane[5].b&&S.en==4))E('仕込めない');
 await p.evaluate(()=>{const i=S.lane.findIndex(c=>c.id=='dan');tap(S.lane[i].u)});await p.tap('text=/^使う/');await chk('3段取り');await p.evaluate(()=>tap(S.lane[5].u));await idle();if(!await p.evaluate(()=>S.lane[0].id=='big'&&S.lane[0].b))E('段取りが効かない');
 await p.evaluate(()=>tap(S.lane[0].u));await p.tap('text=/^ストック \\d/');await idle();await chk('4ストック');if(await p.locator('.sc1').count()!=1)E('ストックに入らない');
 await p.tap('.sc1');await p.tap('.sc1');await idle();if(!await p.evaluate(()=>S.st.length==0&&S.es[0].hp<S.es[0].mhp))E('ストックから使えない');
 await p.evaluate(()=>{S.st=['pin','pin','grow','gun','roll','big','psn','hit','grd'].map(id=>mkC(S,id,'rei'));S.lane=['pin','grow','ram','pow','copy','gun','jam'].map(id=>({...mkC(S,id,'hari'),b:'gun,pin'.includes(id)?1:0,g:2}));S.es[0].ps=6;S.es[0].bl=9;S.bl=12;sel=S.lane[0].u;draw()});await chk('5満杯');
 await p.evaluate(()=>{sel=S.lane[5].u;draw()});await chk('6仕込み済み');
 const play=stop=>p.evaluate(async stop=>{const T=window.__T=window.__T||setTimeout;window.setTimeout=(f,m)=>T(f,0);const sl=()=>new Promise(r=>T(r,0));let n=0;while(n++<900){while(busy)await sl();if(S.ph==stop)return S.ph;if(S.ph=='scout'){document.querySelector('.op').click();continue}if(S.ph!='battle')return S.ph;S.es.forEach(e=>e.hp=Math.min(e.hp,40));S.hp=50;const c=S.lane.find((c,i)=>cost(S,i)<=S.en&&!C[c.id].pick);if(c){sel=c.u;await use('use')}else await fin()}return '終わらない'},stop);
 let r=await play('scout');if(r!='scout')E('スカウトに行けない '+r);await chk('7スカウト');await p.evaluate(()=>document.querySelector('.op').click());r=await play('');await chk('8結果');if(r!='win'||await p.evaluate(()=>S.team.length!=3||R.w!=1))E('最後まで行けない '+r);
 await p.evaluate(()=>go());await p.reload();await p.tap('text=続きから');if(await p.locator('.cd').count()!=7)E('続きが開かない');await p.close()};
(async()=>{const b=await chromium.launch(),Z=[[734,315],[844,390],[667,375],[1280,720],[390,844],[1024,768]];for(let i=0;i<6;i+=3)await Promise.all(Z.slice(i,i+3).map(z=>one(b,...z).catch(e=>er.push(z[0]+' '+e.message.split('\n')[0]))));console.log(er.length?'NG\n'+er.join('\n'):'画面 全部OK');await b.close();process.exitCode=er.length?1:0})()
