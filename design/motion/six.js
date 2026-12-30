// 6体のページ。左右に分かれて、自動で噛みつき合う。軽さを測るための物
{const $=i=>document.getElementById(i),st=$('st'),bg=$('bg').getContext('2d'),fx=$('fx').getContext('2d'),sd=$('sh').getContext('2d'),gc=$('gl'),gl=gc.getContext('webgl2',{premultipliedAlpha:true,antialias:true}),rnd=(a,b)=>a+Math.random()*(b-a);
let W=0,H=0,D=1,num=6,list=[],parts=[],TX=[],imgs=null,last=0,next=.6,shake=0,clock=0,rec=null,fr=[],js=0;
$('nm').insertAdjacentHTML('beforeend',[2,6,12,24].map(n=>`<button data-n="${n}">${n}</button>`).join(''));
/* 並べ方: 片側を2列ずつ、奥から手前へ */
function place(){const h=num/2,rows=Math.min(h,num>12?4:3),cols=Math.ceil(h/rows),s=Math.min(W*(cols>1?.2:.28),H*(num>12?.42:.6))/PIC.w;
 list.forEach((e,i)=>{const k=i>>1,r=k%rows,c=k/rows|0,t=rows>1?r/(rows-1):.6,z=s*(.8+.28*t);e.f=i%2?1:-1;const off=W*(.035+.06*(1-t)+c*.17)+PIC.w*.47*z;e.X=e.f>0?W-off:off;e.Y=H*(.56+.36*t)+c*H*.03;e.s=z})}
function size(){W=st.clientWidth;H=st.clientHeight;D=Math.min(2.5,devicePixelRatio||1);for(const c of [bg,fx,sd,gl]){if(!c)continue;c.canvas.width=W*D;c.canvas.height=H*D;if(c.setTransform)c.setTransform(D,0,0,D,0,0)}place();back()}
function set(n){num=n;list=Array.from({length:n},(_,i)=>({it:i*.71,mv:null,mt:0,bt:9,off:null,done:{},hp:3,wait:0,to:null,id:i}));parts=[];fr=[];
 while(imgs&&TX.length<n)TX.push(RIG.load(imgs));      // 本番に近づけるため、1体ごとに別の絵として読み込む
 for(const b of $('nm').querySelectorAll('button'))b.setAttribute('aria-pressed',b.dataset.n==n);place()}
/* 背景は最初に1回だけ描く */
function back(){const g=bg.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0b2c34');g.addColorStop(.42,'#1f5f62');g.addColorStop(.421,'#17484b');g.addColorStop(1,'#0c2b30');bg.fillStyle=g;bg.fillRect(0,0,W,H);bg.fillStyle='#174b51';bg.beginPath();bg.moveTo(0,H*.42);for(const [x,y] of [[.08,.3],[.2,.35],[.33,.21],[.47,.33],[.6,.25],[.76,.36],[.9,.23],[1,.33]])bg.lineTo(W*x,H*y);bg.lineTo(W,H*.42);bg.fill();bg.fillStyle='#1f5a5b';for(const [x,y,w] of [[.2,.55,.2],[.62,.5,.3],[.85,.95,.26],[.45,.74,.22]]){bg.beginPath();bg.ellipse(W*x,H*y,W*w/2,H*.012+2,0,0,7);bg.fill()}}
/* 動き */
const now=e=>{const p=poseAt(e.it,e.mv,e.mt);if(e.off)for(const k in e.off)p[k]+=e.off[k]*Math.max(0,1-e.bt/.07);return p};
function play(e,k,to){const a=now(e);Object.assign(e,{mv:k,mt:0,done:{},off:null,to:to||e.to});const b=now(e);e.off={};for(const q in b)if(q!='flash'&&q!='fade'&&q!='open')e.off[q]=a[q]-b[q];e.bt=0}
const alive=f=>list.filter(e=>e.f==f&&e.mv!='die'&&!(e.wait>0));
function hitOne(e){const t=e.to;if(!t||t.mv=='die'||t.wait>0)return;shake=Math.min(.3,shake+.16);parts.push({x:t.X-t.f*330*t.s,y:t.Y-170*t.s,r:150*t.s,t:0,d:.24,k:1});if(t.mv=='bite'&&t.mt<MOVES.bite.core)return;t.hp--;play(t,t.hp<=0?'die':'hurt')}
function puff(e,n){const x=e.X+gap(e)*now(e).x;for(let i=0;i<n;i++){const a=rnd(-1,1);parts.push({x:x+a*300*e.s,y:e.Y-4,vx:a*260*e.s,vy:-rnd(40,170)*e.s,r:rnd(16,40)*e.s,t:0,d:rnd(.45,.7)})}}
const gap=e=>{const t=e.to;if(!t)return 0;return -e.f*Math.max(0,Math.abs(e.X-t.X)-(PIC.gx-12)*e.s-330*t.s)};
function attack(e){const a=alive(-e.f);if(a.length)play(e,Math.random()<.75?'bite':'rush',a[Math.random()*a.length|0])}
function tick(dt){clock+=dt;next-=dt;shake=Math.max(0,shake-dt);
 if(next<=0){next=rnd(.22,.5)*6/Math.max(4,num);const a=list.filter(e=>!e.mv&&!(e.wait>0));if(a.length)attack(a[Math.random()*a.length|0])}
 for(const e of list){e.it+=dt;e.bt+=dt;if(e.wait>0){e.wait-=dt;continue}if(!e.mv)continue;const m=MOVES[e.mv];e.mt+=dt;const once=(k,t,f)=>{if(e.mt>=t&&!e.done[k]){e.done[k]=1;f()}};
  (m.dust||[]).forEach((t,i)=>once('d'+i,t,()=>puff(e,e.mv=='die'?14:8)));if(m.hit)once('h',m.hit,()=>hitOne(e));
  if(e.mt>=m.d){if(e.mv=='die'){e.wait=.7;e.hp=3}e.mv=null;e.mt=0;e.off=null}}
 for(const q of parts){q.t+=dt;if(!q.k){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=160*dt}}parts=parts.filter(q=>q.t<q.d)}
function draw(){fx.clearRect(0,0,W,H);sd.clearRect(0,0,W,H);if(!TX.length)return;RIG.begin(W,H);
 const o=list.map(e=>{const p=now(e);return{e,p,x:e.X+gap(e)*p.x,y:e.Y+(e.to?(e.to.Y-e.Y)*Math.max(0,p.x):0)+(e.mv=='bite'||e.mv=='rush'?2:0)}}).sort((a,b)=>a.y-b.y);
 for(const {e,p,x,y} of o){const al=e.wait>0?Math.max(0,1-e.wait/.3):1-p.fade;sd.fillStyle=`rgba(3,18,22,${.45*al})`;sd.beginPath();sd.ellipse(x+e.f*-10*e.s,y,430*e.s*p.sx,45*e.s+1,0,0,7);sd.fill();RIG.draw(TX[e.id],p,x,y,e.s,e.f,al,p.flash)}
 for(const q of parts){const t=q.t/q.d;if(q.k){fx.save();fx.translate(q.x,q.y);fx.rotate(.4);fx.fillStyle=`rgba(255,236,150,${1-t})`;fx.beginPath();const r=q.r*(.55+t*.6);for(let i=0;i<16;i++){const a=i*Math.PI/8,l=r*(i%2?.22+t*.2:i%4?.75:1.1);fx.lineTo(Math.cos(a)*l,Math.sin(a)*l)}fx.fill();fx.restore()}else{fx.fillStyle=`rgba(190,205,180,${.55*(1-t)})`;fx.beginPath();fx.arc(q.x,q.y,q.r*(.6+t),0,7);fx.fill()}}
 const s=shake*22*Math.min(1,H/400);gc.style.transform=fx.canvas.style.transform=s?`translate(${Math.sin(clock*90)*s}px,${Math.cos(clock*73)*s*.7}px)`:''}
/* 測る: 1コマにかかった時間を全部とっておく。画面の速さ(60や120)は、いちばん多い間隔から決める */
const FPS=[30,60,90,120,144];
function sum(a,js){const b=[...a].sort((x,y)=>x-y),mid=b[b.length>>1],hz=FPS.reduce((p,q)=>Math.abs(q-1000/mid)<Math.abs(p-1000/mid)?q:p),tot=a.reduce((x,y)=>x+y,0),late=a.filter(x=>x>1500/hz).length;return{fps:a.length/tot*1000,hz,late:late/a.length*100,worst:b[b.length-1],js:js/a.length}}
function done(){const r=sum(rec.a,rec.js);rec=null;$('go').textContent='15秒測る';
 const ok=r.fps>=55&&r.late<3?'なめらかです':r.fps>=45?'少しカクつきます':r.hz==30?'30コマに抑えられています(省電力モードか、重すぎ)':'重いです';
 const tx=`${num}体: ${ok}。平均 ${r.fps.toFixed(1)}コマ/秒、遅れたコマ ${r.late.toFixed(1)}%、いちばん遅いコマ ${r.worst.toFixed(0)}ms、計算 ${r.js.toFixed(1)}ms/コマ、画面 ${innerWidth}×${innerHeight}(×${devicePixelRatio})`;
 log.push(tx);const [h,...t]=tx.split('。');$('rs').textContent='';$('rs').append(Object.assign(document.createElement('b'),{textContent:h}),'。'+t.join('。'));$('cp').hidden=false;$('cp').textContent='結果をコピー'}
const log=[];
function loop(t){const ms=t-last;last=t;const a=performance.now();if(ms<400)tick(Math.min(.05,ms/1000));draw();js=performance.now()-a;
 if(ms>0&&ms<400){fr.push(ms);if(fr.length>40)fr.shift()}
 if(rec&&ms>0&&!document.hidden){if(t>rec.t0){rec.a.push(ms);rec.js+=js;$('go').textContent='測っています '+Math.ceil((rec.t0+15000-t)/1000);if(t>rec.t0+15000)done()}}
 if((clock*4|0)!=loop.c){loop.c=clock*4|0;if(fr.length>5)$('fn').textContent=Math.round(fr.length/fr.reduce((x,y)=>x+y,0)*1000)}
 requestAnimationFrame(loop)}
$('nm').onclick=e=>{const n=+e.target.dataset.n;if(n){rec=null;$('go').textContent='15秒測る';set(n)}};
$('al').onclick=()=>{for(const e of list)if(!e.mv&&!(e.wait>0))attack(e)};
$('go').onclick=()=>{rec={a:[],js:0,t0:performance.now()+500};$('rs').textContent=num+'体で測っています。画面はそのままにしてください。'};
$('cp').onclick=()=>navigator.clipboard.writeText(log.join('\n')).then(()=>$('cp').textContent='コピーしました',()=>$('cp').textContent='コピーできませんでした');
document.addEventListener('visibilitychange',()=>{if(rec&&document.hidden){rec=null;$('go').textContent='15秒測る';$('rs').textContent='画面が隠れたので、測るのをやめました。'}});
set(6);const ro=new ResizeObserver(()=>{size();draw()});ro.observe(st);
Promise.all([KECHA,BITE_U,BITE_L,BITE_F,BITE_T].map(loadImg)).then(([a,u,l,f,t])=>{if(!gl)throw Error('webgl2');RIG.init(gl);imgs={a,u,l,f,t};set(num)}).catch(e=>{console.error(e);$('rs').textContent='この端末では動きを出せません('+e.message+')'});
requestAnimationFrame(loop);
window.MO={bite:()=>{for(const e of list)Object.assign(e,{mv:null,wait:0,off:null});$('al').onclick();for(const e of list)e.mv='bite'},list:()=>list,step:n=>{for(let i=0;i<n;i++)tick(1/60);draw()},set}}
