// カードのデザイン案その2(ユーザーの絵を元にした形): node design/cards/make2.js → svg2/案_色.svg
// どの案も 860×1204(5:7)。左右のふち60・上はゆるいアーチ・名前の帯・絵・区切り・説明。
// 絵は x60 y46 幅740 高さ620 の所へ、枠の下に重ねる(見えるのは おもに y190〜632)。文字は入れない(書体と縁取りは look.js)
const fs=require('fs'),path=require('path'),{mix,pal,rr,cc,pg,P,lg,cp,G,EO,R}=require('./make.js');
const COL={green:['#2fb52a','#04240f'],blue:['#2f86ee','#06183c'],purple:['#9457ea','#190a3c'],gold:['#f2ae1c','#4a2300']};
let sd=1;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647},f1=n=>+n.toFixed(1);
const IN='M62 1112V136C62 84 98 74 180 63C300 47 560 47 680 63C762 74 798 84 798 136V1112A26 26 0 0 1 772 1138H88A26 26 0 0 1 62 1112z';   // 内側の形
const OUT=rr(12,12,836,1180,52),TOP='M62 200V136C62 84 98 74 180 63C300 47 560 47 680 63C762 74 798 84 798 136V200z';
const cu=(a,b,c,d,n)=>R(n).map(i=>{const t=i/n,u=1-t;return [0,1].map(k=>u*u*u*a[k]+3*u*u*t*b[k]+3*u*t*t*c[k]+t*t*t*d[k])}),li=(a,b,n)=>R(n).map(i=>[a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n]);
const INP=[...li([62,1112],[62,136],46),...cu([62,136],[62,84],[98,74],[180,63],8),...cu([180,63],[300,47],[560,47],[680,63],20),...cu([680,63],[762,74],[798,84],[798,136],8),...li([798,136],[798,1112],46),...cu([798,1112],[798,1126],[786,1138],[772,1138],4),...li([772,1138],[88,1138],32),...cu([88,1138],[74,1138],[62,1126],[62,1112],4)];
const inkRing=(base,amp)=>{const n=INP.length,K=R(Math.ceil(n/5)).map(()=>Math.pow(rnd(),1.7)),ns=i=>{const a=i/5,j=a|0,t=a-j,u=t*t*(3-2*t);return K[j%K.length]*(1-u)+K[(j+1)%K.length]*u+rnd()*.07};const q=INP.map((p,i)=>{const a=INP[(i+n-1)%n],b=INP[(i+1)%n],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,w=base+ns(i)*amp;return [f1(p[0]-dy/l*w),f1(p[1]+dx/l*w)]}),o=INP.map((p,i)=>{const a=INP[(i+n-1)%n],b=INP[(i+1)%n],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;return [f1(p[0]+dy/l*5),f1(p[1]-dx/l*5)]});return pg(o)+pg(q)};
// 筆の線: 点の並びに太さを付けた形
const brush=(pts,w)=>{const n=pts.length,u=[],d=[];pts.forEach((p,i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(n-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,k=w(i/(n-1))/2;u.push([f1(p[0]+dy/l*k),f1(p[1]-dx/l*k)]);d.unshift([f1(p[0]-dy/l*k),f1(p[1]+dx/l*k)])});return pg([...u,...d])};
const hole=(y,b='')=>`M62 ${y[0]}H798V${y[1]}H62z`+b;
// 共通: 影・ふちの立体(左上から光)・内側の面取り
const frame=(q,o={})=>{const bd=o.out||OUT;return P(bd+IN,q.ink,'','',EO+' opacity=".45" transform="translate(0 12)"')+P(bd+IN,o.fill||'url(#bd)',q.ink,o.w||10,EO)+`<g clip-path="url(#rg)">`+(o.mid||'')+P(IN,'',o.lipD||q.d,54,'opacity=".55"')+P(IN,'','url(#lip)',34)+P('M62 1138L14 1190M798 1138L846 1190','',o.lip||q.l,7)+P('M55 1131L8 1182M805 1131L852 1182','',q.dd,4,'opacity=".6"')+`</g>`};
const base=(q,o={})=>lg('bd',mix(q.c,'#ffffff',.12),mix(q.c,q.k,.22),'0 0 .7 1',q.c)+lg('lip',q.ll,q.d,'0 0 1 1',q.l)+`<clipPath id="rg"><path d="${(o.out||OUT)+IN}" clip-rule="evenodd"/></clipPath>`+cp('in',IN);

const KIND={
// 1 墨: ふるえる墨の線・筆の一文字が区切り・白い紙
sumi:q=>{sd=77;const pts=(y0,y1,x0,x1,n=26)=>R(n).map(i=>{const t=i/(n-1);return [x0+(x1-x0)*t,y0+(y1-y0)*t+Math.sin(t*5)*5]});
 const st=(y,x0,x1,h,j)=>brush(pts(y,y-6,x0,x1),t=>h*(t<.06?.55+t*7:t>.62?1-(t-.62)*2.1:1)*(1-j*.25+Math.sin(t*23+h)*j*.25+rnd()*j*.12)+2);
 const spl=R(16).map(()=>{const x=520+rnd()*270,r=2+rnd()*rnd()*9;return `<circle cx="${f1(x)}" cy="${f1(632+(rnd()-.5)*74)}" r="${f1(r)}"/>`}).join('');
 const edge=[[62,206]];R(38).forEach(i=>edge.push([62+i*19.9,f1(199+Math.sin(i*.55)*4+Math.sin(i*1.7)*2+rnd()*2)]));edge.push([798,204]);
 return [base(q)+lg('nb',mix(q.c,'#ffffff',.06),mix(q.c,q.k,.2))+lg('pp','#ffffff',mix(q.p,'#ffffff',.2)),
 G('body',frame(q)+P(brush(li([34,170],[34,1080],30),t=>9*Math.sin(t*3.14)+1),'#fff','','','opacity=".5"')+P(brush(li([828,300],[828,1130],30),t=>12*Math.sin(t*3.14)+1),q.dd,'','','opacity=".45"')+R(5).map(i=>P(brush(li([150+i*9,1158+i*6],[520-i*46,1160+i*6],12),t=>4*(1-t)+1),q.dd,'','','opacity=".5"')).join('')),
 G('text',`<g clip-path="url(#in)">${P('M62 632H798V1140H62z','url(#pp)')}${R(7).map(i=>P(brush(li([620+i*13,1130-i*5],[790,990+i*22],10),t=>5*(1-Math.abs(t-.5))),q.c,'','','opacity=".14"')).join('')}</g>`),
 G('name',`<g clip-path="url(#in)">${P(pg([[62,20],[798,20],...edge.slice().reverse()]),'url(#nb)')}${P(pg([...edge,...edge.slice().reverse().map(([x,y])=>[x,f1(y+5+rnd()*8)])]),q.ink)}${R(6).map(i=>P(brush(li([70,96+i*17],[300-i*26,92+i*17],10),t=>6*(1-t)+1),q.d,'','','opacity=".5"')).join('')}</g>`),
 G('line',P(st(634,34,836,52,.16),q.ink)+P(st(630,48,700,26,.3),q.c)+P(st(623,70,470,6,.4),q.ll)+P(brush(li([600,650],[846,640],12),t=>5*(1-t)+1),q.ink)+P(brush(li([560,612],[812,606],12),t=>4*(1-t)+1),q.ink)+`<g fill="${q.ink}">${spl}</g>`),
 G('window',P(inkRing(4,15),q.ink,'','',EO))]},
// 2 水槽: 説明の所に水がたまり、水面が区切り。名前は絵の上に浮く
suisou:q=>{const wv=(y,a,l,ph)=>{let d=`M40 ${y}`;for(let x=40;x<820;x+=10)d+=`L${x+10} ${f1(y+Math.sin((x+ph)/l)*a+Math.sin((x+ph)/l*2.3)*a*.3)}`;return d},fl=(y,a,l,p)=>wv(y,a,l,p)+'V1160H40z';
 const bub=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" fill-opacity=".14" stroke="#fff" stroke-opacity=".65" stroke-width="${r>10?4:3}"/><path d="M${f1(x-r*.55)} ${f1(y-r*.1)}A${f1(r*.55)} ${f1(r*.55)} 0 0 1 ${f1(x-r*.05)} ${f1(y-r*.55)}" stroke="#fff" stroke-width="${f1(r*.2+1.5)}" fill="none" stroke-linecap="round"/>`;
 const weed=(x,h,s)=>P(brush(R(14).map(i=>[x+Math.sin(i*.75+s)*13,1146-h*i/13]),t=>26*(1-t)+3),mix(q.x,q.c,.28));
 return [base(q)+lg('wt',mix(q.c,q.k,.38),mix(q.x,q.ink,.3))+`<linearGradient id="nb" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${q.dd}" stop-opacity=".96"/><stop offset=".62" stop-color="${q.d}" stop-opacity=".8"/><stop offset="1" stop-color="${q.d}" stop-opacity="0"/></linearGradient>`,
 G('body',frame(q,{mid:R(9).map(i=>`<circle cx="${i%2?830:30}" cy="${170+i*112}" r="${6+i*37%9}" fill="${q.ll}" opacity=".5"/>`).join('')})+P(rr(24,60,13,560,6),'#fff','','','opacity=".55"')+P(rr(24,640,13,60,6),'#fff','','','opacity=".55"')+P(rr(120,20,430,9,4),'#fff','','','opacity=".6"')),
 G('text',`<g clip-path="url(#in)">${P(fl(622,13,58,90),q.l,'','','opacity=".75"')}${P(fl(640,14,66,0),'url(#wt)')}${weed(100,250,0)+weed(140,150,2)+weed(765,210,1)+weed(728,120,3)}${P('M300 650L180 1138H330L390 650zM520 650L560 1138H660L590 650z','#fff','','','opacity=".05"')}</g>`),
 G('name',`<g clip-path="url(#in)">${P('M40 30H820V262H40z','url(#nb)')}</g>`),
 G('line',`<g clip-path="url(#in)">${P(wv(640,14,66,0),'',q.ink,17)}${P(wv(637,14,66,0),'','#fff',8)}${P(wv(652,14,66,0),'',q.ll,4,'opacity=".55"')}</g>`+bub(696,596,17)+bub(736,566,9)+bub(664,560,6)+bub(118,706,8)+bub(748,730,11)+bub(722,772,6)),
 G('window',`<g clip-path="url(#in)">${P(IN,'',q.ink,18)}</g>`+P('M92 330L210 214H270L92 392z','#fff','','','opacity=".2"'))]},
// 3 遺物: 彫った雷文・金の縁・目の飾り
ibutsu:q=>{const au='#f7d684',ad='#8a5a14',am='#d39a35',key=(x,y,h)=>P(`M${x-13} ${y}h26v${h-14}h-18v${-(h-28)}h9v${h-42}`,'',q.dd,5,'opacity=".85"')+P(`M${x-11} ${y+2.5}h26v${h-14}`,'',q.ll,2,'opacity=".6"');
 const dia=(x,y,w,h)=>P(pg([[x-w,y],[x,y-h],[x+w,y],[x,y+h]]),'url(#au)',q.ink,7)+P(pg([[x-w*.55,y],[x,y-h*.55],[x+w*.55,y],[x,y+h*.55]]),q.c,ad,4)+P(pg([[x-w*.55,y],[x,y-h*.55],[x,y]]),q.ll,'','','opacity=".8"');
 const cor=(x,y,a)=>`<g transform="translate(${x} ${y}) scale(${a})">${P('M-48 -48H52L24 -8Q-2 -2 -8 24L-48 52z','url(#au)',q.ink,8)}${P('M-34 -34H20L6 -18Q-14 -10 -18 6L-34 20z','',ad,4)}<circle cx="-20" cy="-20" r="9" fill="${q.c}" stroke="${q.ink}" stroke-width="5"/></g>`;
 return [base(q)+lg('au','#fff3c4',ad,'0 0 .4 1',am)+lg('nb',q.d,q.x)+`<radialGradient id="tx" cy=".35" r=".8"><stop stop-color="${mix(q.x,q.c,.24)}"/><stop offset="1" stop-color="${mix(q.x,q.ink,.4)}"/></radialGradient>`,
 G('body',frame(q,{lip:au})+R(15).map(i=>key(34,122+i*66,58)+key(826,122+i*66,58)).join('')+R(9).map(i=>P(`M${142+i*66} 1158h48v18h-34v-9h20`,'',q.dd,5,'opacity=".85"')).join('')),
 G('text',`<g clip-path="url(#in)">${P('M62 632H798V1140H62z','url(#tx)')}<g fill="none" stroke="${q.c}" opacity=".2" stroke-width="5"><circle cx="430" cy="890" r="190"/><circle cx="430" cy="890" r="166"/>${R(12).map(i=>`<path d="M430 716V690" transform="rotate(${i*30} 430 890)"/>`).join('')}<path d="M264 890Q430 760 596 890Q430 1020 264 890z"/><circle cx="430" cy="890" r="58"/></g></g>`),
 G('name',P(TOP,'url(#nb)')+`<g clip-path="url(#in)">${R(5).map(i=>P(`M${62+i*20} 196L${150+i*20} 60`,'',q.c,4,'opacity=".28"')).join('')}</g>`+P('M62 200H798','',q.ink,22)+P('M62 200H798','',am,10)+P('M62 197H798','','#fff3c4',3)),
 G('window',P(IN,'',q.ink,20)+P(IN,'',am,10)+P(IN,'','#fff3c4',3)),
 G('line',P('M62 632H798','',q.ink,40)+P(pg([[62,632],[92,617],[768,617],[798,632],[768,647],[92,647]]),'url(#au)',ad,3)+R(20).map(i=>i>7&&i<12?'':P(pg([[104+i*34,632],[114+i*34,623],[124+i*34,632],[114+i*34,641]]),q.dd)).join('')+P('M278 632Q352 566 430 566Q508 566 582 632Q508 698 430 698Q352 698 278 632z','url(#au)',q.ink,9)+P('M312 632Q370 590 430 590Q490 590 548 632Q490 674 430 674Q370 674 312 632z',q.x,ad,5)+`<circle cx="430" cy="632" r="35" fill="${q.c}" stroke="${q.ink}" stroke-width="6"/><circle cx="430" cy="632" r="14" fill="${q.ink}"/><path d="M412 618a24 24 0 0 1 16 -9" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>`+dia(62,632,27,34)+dia(798,632,27,34)),
 G('deco',cor(60,60,1)+`<g transform="matrix(-1 0 0 1 860 0)">${cor(60,60,1)}</g><g transform="matrix(1 0 0 -1 0 1204)">${cor(60,60,1)}</g><g transform="matrix(-1 0 0 -1 860 1204)">${cor(60,60,1)}</g>`)]},
// 4 装甲: 切りかきのある板・ねじ・つなぎ目のレール
soukou:q=>{const o='M64 12H300L322 30H538L560 12H796L848 64V400L832 418V566L848 584V820L832 838V990L848 1008V1140L796 1192H560L538 1176H322L300 1192H64L12 1140V1008L28 990V838L12 820V584L28 566V418L12 400V64z';
 const sc=(x,y,r=11,a=30)=>`<circle cx="${x}" cy="${y}" r="${r+4}" fill="${q.ink}"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#mt)"/><path d="M${x-r*.6} ${y}h${r*1.2}" stroke="#1a2329" stroke-width="4" transform="rotate(${a} ${x} ${y})"/>`;
 const vent=(x,y)=>R(4).map(i=>P(`M${x} ${y+i*17}h20`,'',q.ink,8)+P(`M${x} ${y+4+i*17}h20`,'',q.l,2.5)).join('');
 return [base(q,{out:o})+lg('mt','#f3f8fa','#59697a','0 0 .7 1','#a9b8c2')+lg('nb',mix(q.c,'#ffffff',.1),q.d,'0 0 .3 1')+lg('tx','#1a242b','#0d1418')+cp('ht',pg([[62,606],[798,606],[798,656],[62,656]])),
 G('body',frame(q,{out:o})+P('M20 300H56M20 700H56M804 240H840M804 760H840M250 1146V1186M610 1146V1186','',q.ink,5)+P('M20 305H56M20 705H56M804 245H840M804 765H840','',q.ll,2.5,'opacity=".8"')+vent(24,470)+vent(816,470)+sc(40,100)+sc(820,100,11,-20)+sc(42,1100,11,80)+sc(818,1100)+sc(40,900,7)+sc(820,900,7,0)),
 G('text',`<g clip-path="url(#in)">${P('M62 632H798V1140H62z','url(#tx)')}<g stroke="${q.c}" stroke-width="2" opacity=".16">${R(17).map(i=>`<path d="M${84+i*44} 640V1138"/>`).join('')+R(12).map(i=>`<path d="M62 ${660+i*44}H798"/>`).join('')}</g>${P('M62 1060V1138H140zM798 1060V1138H720z',q.c)}${P('M62 1048V1138M150 1138L62 1048M798 1048L710 1138','',q.ink,7)}</g>`),
 G('name',`<g clip-path="url(#in)">${P('M40 30H820V176L784 212H330L300 184H40z','url(#nb)',q.ink,10)}${P('M60 176H304L334 204H780L800 184','',q.l,4)}${R(3).map(i=>P(`M${84+i*30} 172l22 -40h14l-22 40z`,q.ink,'','','opacity=".35"')).join('')}</g>`),
 G('window',`<g clip-path="url(#in)">${P(IN,'',q.ink,20)}</g>`+P('M76 560V600H116M784 560V600H744M76 270V230H116M784 270V230H744','',q.l,6,'opacity=".9"')),
 G('line',P('M30 602H830V660H30z',q.ink)+P('M38 610H822V652H38z','url(#mt)')+P('M38 640H822V652H38z','#33424d','','','opacity=".5"')+`<g clip-path="url(#ht)">${R(9).map(i=>P(`M${66+i*27} 654l25 -46h14l-25 46zM${800-i*27} 654l-25 -46h-14l25 46z`,q.ink,'','','opacity=".85"')).join('')}</g>`+P('M300 588H560L586 614V648L560 674H300L274 648V614z','url(#bd)',q.ink,9)+P('M306 600H554','','#fff',5,'opacity=".6"')+P('M340 631H520','',q.ink,12)+P('M346 631H470','',q.ll,5)+sc(304,631,9,60)+sc(556,631,9,-30))]},
// 5 菌糸: うねる枠・きのこの列が区切り・下は根
kinshi:q=>{sd=5;const mush=(x,y,s,r,v=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${P('M-10 6C-6 -22 -9 -44 -7 -62H7C9 -44 6 -22 12 6z',q.p,q.ink,8/s**.5)}${v?P('M-30 -52C-28 -92 -10 -112 0 -114C10 -112 28 -92 30 -52C14 -44 -14 -44 -30 -52z','url(#cap)',q.ink,8/s**.5):P('M-46 -54C-46 -88 -20 -104 0 -104C20 -104 46 -88 46 -54C28 -42 -28 -42 -46 -54z','url(#cap)',q.ink,8/s**.5)}<ellipse cx="-15" cy="-80" rx="10" ry="7" fill="${q.p}" transform="rotate(-30 -15 -80)"/><ellipse cx="12" cy="-72" rx="6" ry="5" fill="${q.p}"/></g>`;
 const root=(x,h,b)=>P(brush(R(9).map(i=>[x+Math.sin(i*.9+x)*7+b*i*1.4,650+h*i/8]),t=>9*(1-t)+1.5),q.d)+P(brush(R(6).map(i=>[x+b*4+(b>0?-1:1)*i*7,650+h*.45+i*h*.07]),t=>5*(1-t)+1),q.d);
 const o='M66 14C200 6 300 20 430 14C560 8 660 20 794 14C834 16 846 36 847 76C850 240 838 380 846 520C852 680 838 820 846 980C850 1080 848 1120 844 1144C838 1184 818 1192 780 1191C640 1196 540 1184 430 1190C300 1196 200 1184 80 1191C36 1192 20 1180 15 1140C10 1040 22 900 14 740C8 600 22 440 14 300C10 200 12 120 14 70C16 32 30 16 66 14z';
 const spot=(x,y,a,b)=>`<ellipse cx="${x}" cy="${y+4}" rx="${a}" ry="${b}" fill="${q.dd}" opacity=".5"/><ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${q.p}"/>`;
 let sc='M40 20H820V188';R(13).forEach(i=>{sc+=`q-30 ${34+(i%3)*7} -60 0`});sc+='z';
 return [base(q,{out:o})+lg('cap',q.l,q.d,'.2 0 .8 1',q.c)+lg('nb',q.c,q.d)+lg('tx','#fffdf4',q.pp),
 G('body',frame(q,{out:o})+spot(32,170,9,15)+spot(30,250,6,9)+spot(34,430,8,13)+spot(828,220,9,14)+spot(832,330,6,8)+spot(826,520,8,14)+spot(30,820,8,13)+spot(34,900,5,8)+spot(830,860,9,15)+spot(828,1000,6,9)+spot(250,1164,17,9)+spot(330,1170,8,5)+spot(610,1166,15,8)+spot(170,32,14,7)+spot(690,32,15,7)),
 G('text',`<g clip-path="url(#in)">${P('M62 620H798V1140H62z','url(#tx)')}<g opacity=".5">${[[92,150,1],[130,80,-1],[205,56,1],[640,60,-1],[716,96,1],[770,170,-1]].map(a=>root(...a)).join('')}</g></g>`),
 G('name',`<g clip-path="url(#in)">${P(sc,q.ink,'','','transform="translate(0 12)"')}${P(sc,'url(#nb)',q.ink,8)}${R(26).map(i=>P(`M${70+i*28.5} 178v-26`,'',q.dd,4,'opacity=".35"')).join('')}${spot(96,118,17,11)}${spot(136,86,8,6)}${spot(764,120,9,7)}</g>`),
 G('window',`<g clip-path="url(#in)">${P(IN,'',q.ink,18)}</g>`),
 G('line',mush(110,632,.95,-10)+mush(172,634,.62,6,1)+mush(228,636,.42,-6)+mush(612,636,.4,8,1)+mush(664,634,.66,-7)+mush(738,632,1.05,9)+P(brush(R(30).map(i=>[36+i*27.2,636+Math.sin(i*.8)*6]),t=>34-Math.sin(t*3.14)*12),q.ink)+P(brush(R(30).map(i=>[40+i*26.9,634+Math.sin(i*.8)*6]),t=>19-Math.sin(t*3.14)*8),q.pp)+P(brush(R(24).map(i=>[80+i*30,630+Math.sin(i*.9)*5]),t=>4),'#fff')),
 G('deco',mush(66,1196,.8,-8)+mush(116,1198,.5,9)+mush(796,1196,.72,8,1))]},
// 6 斬撃: 名前の帯も区切りもななめ。区切りは切りさいた光
zangeki:q=>{sd=31;const o='M40 12H812L848 48V1120L776 1192H88L12 1116V84z',zz=(y0,y1,a,n)=>R(n+1).map(i=>[f1(20+820*i/n),f1(y0+(y1-y0)*i/n+(i%2?-1:1)*a*(.4+rnd()*.6))]),C=zz(678,590,9,13);
 const slash=(w,c)=>P(brush(C,t=>w*Math.pow(Math.sin(Math.min(1,t*1.02+.02)*3.1),.55)+3),c),sh=(x,y,s,a)=>P(pg([[-16,8],[4,-20],[18,2],[6,14]]),q.c,q.ink,6/s,`transform="translate(${x} ${y}) rotate(${a}) scale(${s})"`);
 return [base(q,{out:o})+lg('nb',q.c,q.dd,'0 0 1 0')+lg('tx',mix(q.x,q.c,.12),mix(q.x,q.ink,.6))+cp('dn','M62 680L798 592V1140H62z'),
 G('body',frame(q,{out:o,mid:P('M12 200L60 150V250L12 300zM12 560L60 510V540L12 590zM848 700L800 750V850L848 800zM848 330L800 380V400L848 350z','#fff','','','opacity=".28"')+P('M12 820L60 770V900L12 950zM848 480L800 530V640L848 590z',q.dd,'','','opacity=".4"')})),
 G('text',`<g clip-path="url(#dn)"><g clip-path="url(#in)">${P('M62 580H798V1140H62z','url(#tx)')}${R(9).map(i=>P(`M${-60+i*120} 1160L${200+i*120} 600h${8+i*17%26}L${-40+i*120+i*7%20} 1160z`,q.c,'','','opacity=".1"')).join('')}</g></g>`),
 G('name',`<g clip-path="url(#in)">${P('M40 30H820V218L40 176z',q.ink)}${P('M40 30H820V206L40 164z','url(#nb)')}${P('M60 165L800 205','',q.ll,5)}${R(4).map(i=>P(`M${62+i*34} 168L${104+i*34} 60h12L${76+i*34} 168z`,'#fff','','','opacity="${(.26-i*.05).toFixed(2)}"'.replace('${(.26-i*.05).toFixed(2)}',(.26-i*.05).toFixed(2)))).join('')}</g>`),
 G('window',`<g clip-path="url(#in)">${P(IN,'',q.ink,18)}</g>`),
 G('line',slash(66,q.ink)+slash(46,q.c)+slash(30,q.ll)+slash(13,'#fff')+sh(250,604,1,20)+sh(196,622,.55,70)+sh(610,566,.8,-30)+sh(672,552,.5,40)+sh(520,694,.7,100)+sh(716,650,.6,10))]}};
const svg=(k,c)=>{const [defs,...g]=KIND[k](pal(COL[c]));return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 860 1204" width="860" height="1204"><defs>${defs}</defs>\n${g.join('\n')}\n</svg>\n`};
const out=path.join(__dirname,'svg2');fs.mkdirSync(out,{recursive:true});let n=0;for(const k in KIND)for(const c in COL){fs.writeFileSync(path.join(out,k+'_'+c+'.svg'),svg(k,c));n++}console.log(n+'枚 → design/cards/svg2');
