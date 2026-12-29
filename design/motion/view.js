// 見本ページの画面。動きの中身は motion.js
{const $=i=>document.getElementById(i),st=$('st'),bg=$('bg').getContext('2d'),fx=$('fx').getContext('2d'),gc=$('gl'),
 gl=gc.getContext('webgl2',{premultipliedAlpha:true,antialias:true}),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
let W=0,H=0,D=1,two=false,ally=false,eff=!calm,list=[],cur=0,parts=[],shake=0,stop=0,queue=[],tgtHit=9,hold=false,rep=0,last=0,clock=0;
const mk=o=>({mv:null,mt:0,it:o,done:{},back:0,bt:9,off:null,next:null});
const BT=[['','待機'],...Object.keys(MOVES).map(k=>[k,MOVES[k].n]),['com','5連続'],['all','ひと通り']];
$('mv').innerHTML=BT.map(([k,n])=>`<button data-k="${k}"${k=='all'?' id="all"':k=='com'?' id="com"':''}>${n}</button>`).join('');

/* 絵を細かい網に貼って、網を曲げる */
const NX=76,NY=32,N=(NX+1)*(NY+1),TX={};let pr,loc,vb,pos=new Float32Array(N*2),ready=false;
function glInit(imgs){const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o};
 pr=gl.createProgram();
 gl.attachShader(pr,sh(gl.VERTEX_SHADER,`#version 300 es
in vec2 p,t;out vec2 v;uniform vec2 r;void main(){v=t;gl_Position=vec4(p.x/r.x*2.-1.,1.-p.y/r.y*2.,0,1);}`));
 gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,`#version 300 es
precision mediump float;in vec2 v;out vec4 o;uniform sampler2D s;uniform float f,a;void main(){vec4 c=texture(s,v);o=vec4(mix(c.rgb,vec3(c.a),f),c.a)*a;}`));
 gl.linkProgram(pr);gl.useProgram(pr);loc=Object.fromEntries(['r','f','a'].map(n=>[n,gl.getUniformLocation(pr,n)]));
 const uv=new Float32Array(N*2),ix=[];for(let j=0,n=0;j<=NY;j++)for(let i=0;i<=NX;i++,n++){uv[n*2]=i/NX;uv[n*2+1]=j/NY;if(i<NX&&j<NY)ix.push(n,n+1,n+NX+1,n+1,n+NX+2,n+NX+1)}
 const at=(n,b)=>{const l=gl.getAttribLocation(pr,n);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0)};
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,uv,gl.STATIC_DRAW);at('t');
 vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,pos.byteLength,gl.DYNAMIC_DRAW);at('p');
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(ix),gl.STATIC_DRAW);
 gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
 for(const k in imgs){gl.bindTexture(gl.TEXTURE_2D,TX[k]=gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,imgs[k]);gl.generateMipmap(gl.TEXTURE_2D);
  for(const [a,b] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b)}
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);ready=true}

/* 並べ方 */
const side=()=>ally?-1:1,gy=()=>H*.83,flip=o=>ally?{...o,x:W-o.x}:o,tgt=()=>flip(tgt0()),tgt0=()=>{const w=two?Math.min(W*.07,H*.2):Math.min(W*.13,H*.27);return{x:Math.max(W*.11,w*.8),w,h:w*1.75}};
const spot=i=>flip(spot0(i));
function spot0(i){if(!two){const s=Math.min(W*.6,H*1.3)/PIC.w;return{x:W*.935-(PIC.w-PIC.gx)*s,y:gy(),s}}
 const s=Math.min(W*.27,H*.62)/PIC.w;return i?{x:W*.97-(PIC.w-PIC.gx)*s,y:gy()-H*.11,s}:{x:W*.7-(PIC.w-PIC.gx)*s,y:gy()+H*.03,s}}
const reach=o=>Math.abs(o.x-tgt().x)-(PIC.gx-12)*o.s-tgt().w*(.42);
function size(){W=st.clientWidth;H=st.clientHeight;D=Math.min(2.5,devicePixelRatio||1);for(const c of st.querySelectorAll('canvas')){c.width=W*D;c.height=H*D}
 bg.setTransform(D,0,0,D,0,0);fx.setTransform(D,0,0,D,0,0);if(gl)gl.viewport(0,0,gc.width,gc.height)}
function reset(){list=two?[mk(0),mk(1.1)]:[mk(0)];cur=0;parts=[];stop=shake=0}

/* 動かす */
const BL=.07;   // 前の動きの途中から次へつなぐ時間(秒)
const now=e=>{const p=poseAt(e.it,e.mv,e.mt,$('am').value/100);if(e.off)for(const k in e.off)p[k]+=e.off[k]*Math.max(0,1-e.bt/BL);return p};
function play(k,i=cur){const e=list[i];if(!e)return;hold=false;cur=i;const m=e.mv&&MOVES[e.mv];if(m&&m.core&&k&&e.mt<m.core){e.next=k;return}
 const a=now(e);Object.assign(e,{mv:k||null,mt:0,done:{},back:0,off:null,next:null});const b=now(e);e.off={};for(const q in b)if(q!='flash'&&q!='fade'&&q!='open')e.off[q]=a[q]-b[q];e.bt=0}
function puff(o,p,n,big){if(!eff)return;const x=o.x-side()*p.x*reach(o);for(let i=0;i<n;i++){const a=Math.random()*2-1;parts.push({x:x+a*300*o.s,y:o.y-4,vx:a*260*o.s,vy:-(40+Math.random()*130)*o.s,r:(16+Math.random()*24)*o.s*big,t:0,d:.45+Math.random()*.25,k:0})}}
function step(e,o,dt){e.it+=dt;if(e.back>0){e.back-=dt;return}
 e.bt+=dt;if(!e.mv)return;const m=MOVES[e.mv];e.mt+=dt;if(e.next&&e.mt>=m.core){const k=e.next;e.next=null;play(k,list.indexOf(e));return}const once=(k,t,f)=>{if(e.mt>=t&&!e.done[k]){e.done[k]=1;f()}};
 (m.dust||[]).forEach((t,i)=>once('d'+i,t,()=>{puff(o,poseAt(e.it,e.mv,e.mt),e.mv=='die'?14:8,e.mv=='die'?1.6:1);if(e.mv=='die'&&!i)shake=.25}));
 if(m.hit)once('h',m.hit,()=>{stop=.085;shake=.3;tgtHit=0;const g=tgt();if(eff)parts.push({x:g.x+side()*g.w*.35,y:o.y-g.h*.45,r:g.w*.8,t:0,d:.26,k:1})});
 if(m.shake)once('s',0,()=>{stop=.06;if(eff)parts.push({x:o.x-side()*150*o.s,y:o.y-190*o.s,r:150*o.s,t:0,d:.24,k:1})});
 if(e.mt>=m.d){if(m.end)e.back=.5;e.mv=null;e.mt=0;if(queue.length)setTimeout(()=>{if(queue.length)play(queue.shift())},m.end?900:420)}}

/* 描く */
function scene(){const g=bg.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0b2c34');g.addColorStop(.62,'#1f5f62');g.addColorStop(.621,'#17484b');g.addColorStop(1,'#0c2b30');bg.fillStyle=g;bg.fillRect(-20,-20,W+40,H+40);
 bg.fillStyle='#174b51';bg.beginPath();bg.moveTo(-20,H*.62);for(const [x,y] of [[.08,.5],[.2,.55],[.33,.41],[.47,.53],[.6,.45],[.76,.56],[.9,.43],[1.05,.54]])bg.lineTo(W*x,H*y);bg.lineTo(W+20,H*.62);bg.fill();
 bg.fillStyle='#1f5a5b';for(const [x,y,w] of [[.2,.74,.2],[.62,.7,.3],[.85,.93,.26],[.36,.95,.22]]){bg.beginPath();bg.ellipse(W*x,H*y,W*w/2,H*.012+2,0,0,7);bg.fill()}}
function shadow(x,y,rx,a){bg.fillStyle=`rgba(3,18,22,${a})`;bg.beginPath();bg.ellipse(x,y,rx,rx*.11+2,0,0,7);bg.fill()}
function target(){const g=tgt(),y=gy(),k=Math.max(0,1-tgtHit/.4),f=side(),dx=-f*k*g.w*.45,sq=1-k*.12;shadow(g.x+dx,y,g.w*.62,.45);
 bg.save();bg.translate(g.x+dx,y);bg.rotate(-f*k*.22);bg.scale(1/sq,sq);bg.fillStyle=k>.75?'#fff':ally?'#8f4fb0':'#3f86c9';bg.beginPath();bg.roundRect(-g.w/2,-g.h,g.w,g.h,g.w*.5);bg.fill();
 bg.fillStyle='#fff';bg.font=`800 ${Math.max(11,g.w*.24)}px "M PLUS Rounded 1c",sans-serif`;bg.textAlign='center';bg.textBaseline='middle';if(k<=.75)bg.fillText(ally?'敵':'味方',0,-g.h*.55);bg.restore()}
// k=絵の名前。t(のど)は、上くちびると下くちびるの間に張る
const lip=(x,up)=>212+(up?72:94)*Math.max(0,(410-x)/390)**1.45;
function mesh(p,o,al,k){const f=side(),X=o.x-f*p.x*reach(o);for(let j=0,n=0;j<=NY;j++)for(let i=0;i<=NX;i++){let q;
  if(k=='t'){const x=20+i/NX*392,v=j/NY,a=bend(x,lip(x,1)-3,p,'u'),b=bend(x,lip(x,0)+3,p,'l');q=[a[0]+(b[0]-a[0])*v,a[1]+(b[1]-a[1])*v]}else q=bend(i/NX*PIC.w,j/NY*PIC.h,p,k);
  pos[n++]=X+f*q[0]*o.s;pos[n++]=o.y+q[1]*o.s}
 gl.bindTexture(gl.TEXTURE_2D,TX[k||'a']);
 gl.bufferSubData(gl.ARRAY_BUFFER,0,pos);gl.uniform2f(loc.r,W,H);gl.uniform1f(loc.f,calm?p.flash*.4:p.flash);gl.uniform1f(loc.a,al);gl.drawElements(gl.TRIANGLES,NX*NY*6,gl.UNSIGNED_SHORT,0)}
function draw(){scene();target();if(ready){gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT)}
 [...list.keys()].reverse().forEach(i=>{const e=list[i],o=spot(i),p=now(e),m=e.mv&&MOVES[e.mv];
  if(m&&m.shake&&eff&&e.mt<m.shake[1]){const z=1-e.mt/m.shake[1];p.x+=Math.sin(e.mt*95)*.018*z}
  const al=e.back>0?Math.max(0,1-e.back/.25):1-p.fade;shadow(o.x-side()*(p.x*reach(o)+10*o.s),o.y,430*o.s*p.sx*(1-p.y/300),.5*al*(1-p.y/160));if(ready&&al>0)for(const k of p.open>2.5?['t','u','l','f']:[''])mesh(p,o,al,k)});
 fx.clearRect(0,0,W,H);for(const q of parts){const t=q.t/q.d;if(q.k){fx.save();fx.translate(q.x,q.y);fx.rotate(.4);fx.fillStyle=`rgba(255,236,150,${1-t})`;fx.beginPath();const r=q.r*(.55+t*.6);for(let i=0;i<16;i++){const a=i*Math.PI/8,l=r*(i%2?.22+t*.2:i%4?.75:1.1);fx.lineTo(Math.cos(a)*l,Math.sin(a)*l)}fx.fill();fx.restore()}
  else{fx.fillStyle=`rgba(190,205,180,${.55*(1-t)})`;fx.beginPath();fx.arc(q.x,q.y,q.r*(.6+t),0,7);fx.fill()}}
 const s=eff&&shake>0?shake*22*Math.min(1,H/400):0;for(const c of st.querySelectorAll('canvas'))c.style.transform=s?`translate(${Math.sin(clock*90)*s}px,${Math.cos(clock*73)*s*.7}px)`:'';
 const e=list[cur],m=e.mv&&MOVES[e.mv];if(!hold)$('tm').value=m?e.mt/m.d*1000:e.it%2.6/2.6*1000;$('to').textContent=(m?m.n+' '+e.mt.toFixed(2):'待機 '+(e.it%2.6).toFixed(2))+'秒';
 for(const b of $('mv').children)b.setAttribute('aria-pressed',queue.length?b.dataset.k=='all':b.dataset.k==(e.mv||''))}
function tick(dt){clock+=dt;dt*=$('sp').value/100;shake=Math.max(0,shake-dt);if(hold)return;if(stop>0){stop-=dt;return}tgtHit+=dt;
 list.forEach((e,i)=>step(e,spot(i),dt));for(const q of parts){q.t+=dt;if(!q.k){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=160*dt}}parts=parts.filter(q=>q.t<q.d)}
function loop(t){const dt=Math.min(.05,(t-last)/1000||0);last=t;tick(dt);draw();requestAnimationFrame(loop)}

/* ボタン */
$('mv').onclick=e=>{const k=e.target.dataset.k;if(k==null)return;queue=[];clearInterval(rep);if(k=='com'){let n=5;const f=()=>{play('bite');if(--n<=0)clearInterval(rep)};f();rep=setInterval(f,$('iv').value*10/($('sp').value/100))}else if(k=='all'){reset();queue=['rush','hurt','die'];play('bite')}else play(k)};
$('tm').oninput=()=>{const e=list[cur],v=$('tm').value/1000;queue=[];clearInterval(rep);hold=true;e.off=e.next=null;stop=shake=0;parts=[];e.back=0;if(e.mv)e.mt=Math.min(v*MOVES[e.mv].d,MOVES[e.mv].d-.001);else e.it=v*2.6};
const out=()=>{$('so').textContent='×'+($('sp').value/100).toFixed(1);$('ao').textContent=$('am').value+'%';$('io').textContent=($('iv').value/100).toFixed(2)+'秒ごと'};$('sp').oninput=$('am').oninput=$('iv').oninput=out;out();
$('two').onclick=()=>{two=!two;$('two').setAttribute('aria-pressed',two);queue=[];clearInterval(rep);hold=false;reset()};
$('al').onclick=()=>{ally=!ally;$('al').setAttribute('aria-pressed',ally);queue=[];clearInterval(rep);hold=false;reset()};
$('ef').onclick=()=>{eff=!eff;$('ef').setAttribute('aria-pressed',eff)};$('ef').setAttribute('aria-pressed',eff);
st.onpointerdown=e=>{const r=st.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;for(let i=0;i<list.length;i++){const o=spot(i);if(Math.abs(x-o.x)<500*o.s&&y<o.y+20&&y>o.y-400*o.s){queue=[];play('hurt',i);return}}};
const ro=new ResizeObserver(()=>{size();draw()});
const load=src=>new Promise((y,n)=>{const im=new Image();im.onload=()=>y(im);im.onerror=n;im.src=src});
Promise.all([KECHA,BITE_U,BITE_L,BITE_F,BITE_T].map(load)).then(([a,u,l,f,t])=>{try{if(!gl)throw Error('webgl2');glInit({a,u,l,f,t})}catch(e){console.error(e);st.append(a);$('to').textContent='この端末では動きを出せません'}});
reset();size();ro.observe(st);requestAnimationFrame(loop);
window.MO={play,now,step:(n)=>{for(let i=0;i<n;i++)tick(1/60);draw()},list:()=>list,set:(k,t)=>{const e=list[cur];e.mv=k;e.mt=t;e.off=e.next=null;hold=true;draw()}};}
