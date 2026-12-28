// 画像で確かめる道具。選んだ画面を撮って、1枚の表にまとめる(Claudeはその1枚だけ見ればよい)
// 使い方:
//   node tools/shot.js 戦闘 マップ                名前に「戦闘」か「マップ」を含む画面(名前の一覧は node tools/shot.js -l)
//   node tools/shot.js -j "名前=コード" …         その場で書いた場面。コードは ページの中で動かす式
//   node tools/shot.js 戦闘 -s 844x390,568x320    大きさを変える(大きさごとに1枚の表)
//   node tools/shot.js -b HEAD                    直す前(Gitの版)と今を全部くらべ、変わった画面だけを 前・今・違い の3枚で並べる
//   そのほか: -o 保存先(何も書かなければ shots/)  -c 列の数  -x きれいさ(1=ふつう、2=人に見せる時)  -1 1枚ずつも残す  index4.html
//   くらべる時は、同じ種から始めるので、直していない画面は1点も変わらない
const A=process.argv.slice(2),opt={o:'shots',s:'844x390',x:'1',c:''},W=[],J=[];let one=0,list=0;
for(let i=0;i<A.length;i++){const a=A[i];if(a=='-1')one=1;else if(a=='-l')list=1;else if(a=='-j')while(A[i+1]&&/^[^=\s-][^=]*=/.test(A[i+1]))J.push(A[++i]);else if(/^-[osxcb]$/.test(a))opt[a[1]]=A[++i];else if(!a.endsWith('.html'))W.push(a)}
const {chromium}=require('playwright'),path=require('path'),fs=require('fs'),cp=require('child_process'),{L,open,run,FILE}=require('./ui3.js'),D=path.resolve(__dirname,'..'),O=path.resolve(opt.o);
if(list){console.log(L.map(x=>x[0]).join('  '));process.exit()}
const Q=(J.length?J.map(j=>{const k=j.indexOf('=');return [j.slice(0,k),j.slice(k+1)]}):[]).concat(W.length?L.filter(x=>W.some(w=>x[0].includes(w))):J.length?[]:L);
/* 画面1つを撮る。種を決め、動きを止めてから場面を作る */
const take=async(c,F,f,ms=120)=>{const p=await c.newPage(),er=[];p.on('pageerror',e=>er.push(e.message));await p.route(/^https?:/,r=>r.abort());await p.goto('file://'+F);await p.evaluate(()=>{FX.speed='off';RNG.s=5});try{await run(p,f)}catch(e){er.push(e.message.split('\n')[0])}await p.waitForTimeout(ms);const b=await p.screenshot({animations:'disabled'});await p.close();return {b,er}};
/* 違いを数える: 2枚を重ねて、違う点を赤くした絵を返す */
const diff=async([a,b])=>{const im=s=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.src='data:image/png;base64,'+s}),x=await im(a),y=await im(b),w=x.width,h=x.height,c=new OffscreenCanvas(w,h),g=c.getContext('2d',{willReadFrequently:true});g.drawImage(x,0,0);const p=g.getImageData(0,0,w,h);g.clearRect(0,0,w,h);g.drawImage(y,0,0);const q=g.getImageData(0,0,w,h);let n=0,m=0;for(let i=0;i<p.data.length;i+=4){const d=Math.abs(p.data[i]-q.data[i])+Math.abs(p.data[i+1]-q.data[i+1])+Math.abs(p.data[i+2]-q.data[i+2]);if(d>24){n++;if(d>90)m++;q.data[i]=255;q.data[i+1]=40;q.data[i+2]=60}else{const v=(q.data[i]+q.data[i+1]+q.data[i+2])/3*.35+150;q.data[i]=q.data[i+1]=q.data[i+2]=v}}g.putImageData(q,0,0);const bl=await c.convertToBlob(),u=new Uint8Array(await bl.arrayBuffer());let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));return [n/(w*h)*100,btoa(s),m]};   // m=はっきり違う点。ふちのにじみだけの違い(ブラウザの描き方の揺れ)は数えない
/* 1枚の表にする */
const sheet=async(b,cells,col,out,w)=>{const p=await b.newPage({viewport:{width:col*(w+8)+8,height:400}});await p.setContent('<style>body{margin:8px;background:#777;font:12px sans-serif;display:grid;grid-template-columns:repeat('+col+','+w+'px);gap:8px}div{background:#222;color:#fff}img{display:block;width:'+w+'px}p{margin:0;padding:2px 6px}</style>'+cells.map(([n,s])=>'<div><p>'+n+'</p><img src="data:image/png;base64,'+s+'"></div>').join(''));await p.waitForTimeout(100);await p.screenshot({path:out,fullPage:true});await p.close()};
(async()=>{fs.mkdirSync(O,{recursive:true});if(!Q.length){console.log('その名前の画面がありません(一覧は -l)');process.exit(1)}
 const b=await chromium.launch(),now=path.join(D,FILE);let old='';if(opt.b){old=path.join(O,'_before.html');fs.writeFileSync(old,cp.execFileSync('git',['show',opt.b+':'+FILE],{cwd:D,maxBuffer:1<<26}))}
 const dp=opt.b?await b.newPage():null;
 for(const s of opt.s.split(',')){const [w,h]=s.split('x').map(Number),c=await open(b,w,h,+opt.x),R=[];let i=0;
  await Promise.all([0,1,2,3].map(async()=>{while(i<Q.length){const k=i++,[n,f]=Q[k],y=await take(c,now,f);y.er.forEach(e=>console.log('エラー '+n+': '+e));if(!old){R[k]=[[n,y.b.toString('base64')]];if(one)fs.writeFileSync(path.join(O,n+'_'+s+'.png'),y.b);continue}
   let x=await take(c,old,f);if(x.b.equals(y.b))continue;x=await take(c,old,f,700);const y2=await take(c,now,f,700);if(x.b.equals(y2.b))continue;y.b=y2.b;   // 時間差の動きの途中を撮っただけかもしれないので、長く待って撮り直す
   const [d,g,m]=await dp.evaluate(diff,[x.b.toString('base64'),y.b.toString('base64')]);if(m<12)continue;R[k]=[[n+' 前',x.b.toString('base64')],[n+' 今',y.b.toString('base64')],[n+' 違い '+d.toFixed(2)+'%',g]];console.log('変わった '+s+' '+n+' '+d.toFixed(2)+'%')}}));
  const cells=R.filter(Boolean).flat();if(cells.length){const col=+opt.c||(old?3:Math.min(cells.length,w>h?3:5)),out=path.join(O,'sheet_'+s+'.png');for(let k=0,m=col*8;k<cells.length;k+=m)await sheet(b,cells.slice(k,k+m),col,k?out.replace('.png','_'+(k/m+1)+'.png'):out,Math.min(w,w>h?640:300));console.log(s+': '+cells.length+'枚 → '+path.relative(process.cwd(),out)+(cells.length>col*8?' ほか'+(Math.ceil(cells.length/col/8)-1)+'枚':''))}else console.log(s+': '+(old?'変わった画面はない('+Q.length+'種)':'0枚'));await c.close()}
 if(old)fs.unlinkSync(old);await b.close()})();
