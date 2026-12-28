/* ===== 舞台に出す・動かす ===== */
const stage=(el,l)=>{ST=el;el.innerHTML='<div class="sc"></div><div class="fxl"></div><canvas class="cv" width="1688" height="780"></canvas>';el.dataset.l=l;FL=Q('.fxl');CV=Q('canvas.cv');CX=CV.getContext('2d');CX.scale(2,2)};
/* 前の再生を止めて、演出の層を空にする */
const clearFx=()=>{TOK++;PS=[];if(PRF)cancelAnimationFrame(PRF);PRF=0;if(!ST)return;ST.getAnimations({subtree:true}).forEach(a=>{try{a.cancel()}catch(e){}});ST.style.perspective='';ST.style.background='';FL.innerHTML='';CX.globalAlpha=1;CX.clearRect(0,0,844,390)};
const show=k=>{clearFx();QA(':scope>.sc').forEach((e,i)=>i&&e.remove());const s=Q('.sc');s.style.cssText='';s.innerHTML=SC[k]();return s};
/* 画面の番号や名前 → 出す案の名前。PICKS には、選んだ案(画面1〜15)が入る */
const PICKS={};
const scr=n=>typeof n=='string'?n:(PICKS[n]&&SC[PICKS[n]]?PICKS[n]:S0[n]);
SC.next=()=>(k=>k=='m1'?SC.m3():SC[k]())(scr(3)).replace(/1層/g,'2層');
/* 画面移動: 前の画面を出して、少し待って、つなぐ */
const playMove=async(m,i,{wait=420,keep}={})=>{if(typeof seMove=='function')setTimeout((t=>()=>t+1==TOK&&seMove(m[4][i][0]))(TOK),wait/SPD);const v=m[4][i],f=scr(m[2]),n=scr(m[3]);let a;if(keep){clearFx();a=Q('.sc')}else a=show(f);const b=document.createElement('div');b.className='sc';b.style.visibility='hidden';b.innerHTML=SC[n]();a.after(b);const t=TOK;await WA(wait);b.style.visibility='';const p=POS[v[0]=='zoomout'||v[0]=='suck'?n:f]||[],o={x:p[0],y:p[1],...v[3]};if(o.r&&f!='d2')delete o.r;
 try{await MV[v[0]](a,b,o)}finally{if(t==TOK){a.remove();b.style.cssText='';ST.style.background='';FL.innerHTML='';b.getAnimations({subtree:true}).forEach(x=>{x.oncancel=null;x.cancel()});CX.clearRect(0,0,844,390)}}};
