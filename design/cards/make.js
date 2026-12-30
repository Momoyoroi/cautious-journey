// カードの枠の案を作る: node design/cards/make.js → svg/案_色.svg
// どの案も 600×840。絵の窓は x50 y92 幅500 高さ380(ここは透明。絵はこの下に重ねる)。文字・コスト・数字は入れない
const fs=require('fs'),path=require('path');
const hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),mix=(a,b,t)=>{const x=hx(a),y=hx(b);return '#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const COL={blue:['#3c8ae0','#071a3a'],purple:['#9068de','#170b38'],green:['#33a65a','#05261b'],gold:['#f0b32e','#4a2400']};
const pal=([c,k])=>({c,k,l:mix(c,'#ffffff',.32),ll:mix(c,'#ffffff',.62),p:mix(c,'#fffaf0',.87),pp:mix(c,'#fff6e2',.74),d:mix(c,k,.36),dd:mix(c,k,.62),x:mix(c,k,.82),ink:mix(k,'#04090c',.45)});
const AX=50,AY=92,AW=500,AH=380;
const rr=(x,y,w,h,r)=>`M${x+r} ${y}h${w-2*r}a${r} ${r} 0 0 1 ${r} ${r}v${h-2*r}a${r} ${r} 0 0 1 ${-r} ${r}h${2*r-w}a${r} ${r} 0 0 1 ${-r} ${-r}v${2*r-h}a${r} ${r} 0 0 1 ${r} ${-r}z`;
const cc=(x,y,w,h,c)=>`M${x+c} ${y}h${w-2*c}l${c} ${c}v${h-2*c}l${-c} ${c}h${2*c-w}l${-c} ${-c}v${2*c-h}z`;
const pg=a=>'M'+a.map(p=>p.join(' ')).join('L')+'z';
const P=(d,f,s,w,x='')=>`<path d="${d}" fill="${f||'none'}"${s?` stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`:''}${x?' '+x:''}/>`;
const lg=(id,a,b,v='0 0 0 1',m)=>{const [x1,y1,x2,y2]=v.split(' ');return `<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"><stop stop-color="${a}"/>${m?`<stop offset=".5" stop-color="${m}"/>`:''}<stop offset="1" stop-color="${b}"/></linearGradient>`};
const cp=(id,d)=>`<clipPath id="${id}"><path d="${d}"/></clipPath>`,G=(id,s,x='')=>`<g id="${id}"${x?' '+x:''}>${s}</g>`,EO='fill-rule="evenodd"';
const R=n=>Array.from({length:n},(_,i)=>i);

const KIND={
// A 標本ケース: 丸い厚い枠・ガラスの光・真ちゅうのねじ
a:q=>{const hole=rr(AX,AY,AW,AH,22),B=rr(20,16,560,800,46),ban=rr(26,38,548,90,30),pan=rr(50,506,500,276,24);
 const screw=(x,y,a)=>`<g transform="translate(${x} ${y}) rotate(${a})"><circle r="13" fill="url(#br)" stroke="${q.ink}" stroke-width="5"/><path d="M-7 0H7" stroke="#5d3a08" stroke-width="4" stroke-linecap="round"/></g>`;
 return [lg('bd',q.c,q.dd,'0 0 .5 1')+lg('bn',q.l,q.c)+lg('br','#ffe7a3','#b07a1e','0 0 1 1')+lg('pn',q.x,mix(q.x,q.dd,.45))+cp('h',hole)+cp('b',ban)+cp('p',pan)+cp('bo',B),
 G('body',P(rr(24,28,552,800,46)+hole,q.ink,'','',EO+' opacity=".45"')+P(B+hole,'url(#bd)',q.ink,10,EO)
  +`<g clip-path="url(#bo)">${P('M20 700H50V60H20zM550 100h30v700h-30z',q.ink,'','','opacity=".16"')}${P(rr(31,27,538,778,36),'',q.ll,5,'opacity=".6"')}${P('M560 150V760Q560 798 520 798H90','',q.ink,8,'opacity=".3"')}</g>`),
 G('window',`<g clip-path="url(#h)">${P('M70 472L250 92H330L150 472z','#fff','','','opacity=".13"')}${P('M185 472L365 92H390L210 472z','#fff','','','opacity=".1"')}${P(hole,'',q.ink,26,'opacity=".35"')}</g>`+P(hole,'',q.ink,9)+P(rr(43,85,514,394,28),'',q.l,4)),
 G('text',P(pan,'url(#pn)',q.ink,8)+`<g clip-path="url(#p)">${P('M50 506H550V524H50z',q.ink,'','','opacity=".45"')}</g>`+P(rr(60,516,480,256,16),'',q.c,2.5,'opacity=".55"')),
 G('type',P(rr(214,470,172,52,26),q.ink)+P(rr(220,474,160,42,21),'url(#bn)',q.ink,5)+P('M240 483H360','','#fff',5,'opacity=".45"')),
 G('name',P(rr(26,46,548,90,30),q.ink)+P(ban,'url(#bn)',q.ink,9)+`<g clip-path="url(#b)">${P('M26 108H574V130H26z',q.d,'','','opacity=".6"')}</g>`+P('M62 54H538','','#fff',7,'opacity=".55"')),
 G('deco',screw(48,794,35)+screw(552,794,-20))]},
// B 菌傘: 名前の帯がきのこの傘、種類の札はつば、下に菌糸と小さなきのこ
b:q=>{const hole=rr(AX+6,AY,AW-12,AH,14),B='M30 120H570C566 300 564 520 574 740C578 800 546 818 496 816H104C54 818 22 800 26 740C36 520 34 300 30 120z';
 const cap='M12 128C6 56 128 12 300 12C472 12 594 56 588 128C586 152 560 156 544 142C530 160 500 158 488 140C474 156 446 154 434 137C420 152 394 150 382 134C368 148 344 146 332 132C320 144 280 144 268 132C256 146 232 148 218 134C206 150 180 152 166 137C154 154 126 156 112 140C100 158 70 160 56 142C40 156 14 152 12 128z';
 const sp=(x,y,a,b,r)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" transform="rotate(${r} ${x} ${y})" fill="${q.p}"/><path d="M${x-a*.7} ${y+b*.45}Q${x} ${y+b*1.15} ${x+a*.7} ${y+b*.45}" transform="rotate(${r} ${x} ${y})" stroke="${q.ll}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
 const mush=(x,y,s,r)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${P('M-11 0C-9 -22 -10 -36 -8 -48H8C10 -36 9 -22 13 0z',q.p,q.ink,6)}${P('M-34 -42C-34 -74 -14 -88 0 -88C16 -88 36 -74 34 -42C20 -34 -20 -34 -34 -42z','url(#cp)',q.ink,6)}<ellipse cx="-12" cy="-65" rx="8" ry="6" fill="${q.p}"/><ellipse cx="11" cy="-58" rx="5" ry="4" fill="${q.p}"/></g>`;
 const pan='M66 512H534C532 590 536 680 540 744C542 776 524 788 494 787H106C76 788 58 776 60 744C64 680 68 590 66 512z';
 return [lg('st',mix(q.pp,'#ffffff',.2),mix(q.ll,q.c,.25),'0 0 1 0')+lg('cp',q.l,q.d,'.2 0 .7 1',q.c)+lg('pn',q.p,q.pp)+lg('sh',q.k,q.k)+cp('c',cap)+cp('h',hole)+cp('bo',B),
 G('body',P(B+hole,q.ink,'','',EO+' opacity=".45" transform="translate(0 12)"')+P(B+hole,'url(#st)',q.ink,10,EO)+`<g clip-path="url(#bo)">${R(4).map(i=>P(`M${42} ${200+i*150}q-6 60 -2 110`,'',q.c,3.5,'opacity=".5"')+P(`M${557} ${170+i*150}q4 60 2 110`,'',q.d,3.5,'opacity=".5"')).join('')}</g>`),
 G('window',`<g clip-path="url(#h)">${P('M40 92H560V176C440 146 160 146 40 176z',q.k,'','','opacity=".5"')}${P(hole,'',q.ink,20,'opacity=".28"')}</g>`+P(hole,'',q.ink,9)),
 G('text',P(pan,'url(#pn)',q.ink,7)+P('M80 530C80 600 74 690 74 742C74 766 86 773 108 773H492C514 773 526 766 526 742C526 690 520 600 520 530','',q.c,2.5,'opacity=".5"')),
 G('type',P('M20 470C120 446 480 446 580 470C588 486 578 508 564 518C540 502 524 522 506 510C488 526 470 508 450 518C432 504 412 524 392 512C372 526 352 508 332 518C312 506 290 526 270 512C250 524 230 506 210 518C190 506 170 524 150 510C130 522 112 506 94 516C76 504 54 522 36 518C22 508 12 486 20 470z','url(#st)',q.ink,8)+P('M52 478C160 462 440 462 548 478','','#fff',6,'opacity=".7"')+R(11).map(i=>P(`M${80+i*44} 487v14`,'',q.d,3.5,'opacity=".45"')).join('')),
 G('name',P(cap,q.ink,'','','transform="translate(0 9)" opacity=".5"')+P(cap,'url(#cp)',q.ink,10)+`<g clip-path="url(#c)">${P('M0 150V112C120 140 480 140 600 112V170H0z',q.k,'','','opacity=".28"')}${sp(66,82,24,17,-28)}${sp(118,42,13,8,-18)}${sp(533,80,26,18,26)}${sp(474,38,14,8,16)}${sp(38,120,9,8,0)}${sp(566,119,8,7,0)}</g>`+P('M150 38C240 22 350 22 430 34','','#fff',7,'opacity=".5"')),
 G('deco',P('M70 812C110 790 150 806 190 814M410 814C450 804 500 788 534 812','',q.ink,9)+P('M70 812C110 790 150 806 190 814M410 814C450 804 500 788 534 812','',q.pp,4)+mush(38,826,.95,-9)+mush(76,830,.6,10)+mush(566,826,.8,9))]},
// C 工業プレート: 鋼の板・びょう・色の警告しま・歯車
c:q=>{const hole=cc(AX,AY,AW,AH,20),B=cc(20,16,560,800,48),ban='M18 60L46 36H554L582 60V106L554 130H46L18 106z',pan=cc(54,512,492,266,22);
 const bolt=(x,y,r=10)=>`<circle cx="${x}" cy="${y+2}" r="${r+3}" fill="#0b1318"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#bt)"/><path d="M${x-r*.5} ${y-r*.4}a${r*.7} ${r*.7} 0 0 1 ${r*.8} -${r*.2}" stroke="#fff" stroke-width="2.5" fill="none" opacity=".7" stroke-linecap="round"/>`;
 const gear=(x,y,r,n)=>{let d='';R(n).forEach(i=>{const a=i/n*6.2832,t=6.2832/n;[[r*.8,-.32],[r,-.2],[r,.2],[r*.8,.32]].forEach(([k,o])=>{d+=(d?'L':'M')+(x+Math.cos(a+o*t)*k).toFixed(1)+' '+(y+Math.sin(a+o*t)*k).toFixed(1)})});return P(d+'z','url(#bn)',q.ink,7)+`<circle cx="${x}" cy="${y}" r="${r*.45}" fill="${q.x}" stroke="${q.ink}" stroke-width="6"/><circle cx="${x}" cy="${y}" r="${r*.18}" fill="url(#bt)"/>`};
 return [lg('mt','#93a4ae','#36434b','0 0 .6 1','#5d6d77')+lg('bt','#eef5f8','#6d7f8a','0 0 1 1')+lg('bn',q.l,q.d,'0 0 0 1',q.c)+lg('pn','#101a20','#1d2b33')+cp('h',hole)+cp('b',ban)+cp('sf',cc(54,470,492,34,8))+cp('bo',B),
 G('body',P(B+hole,'#05090c','','',EO+' opacity=".5" transform="translate(0 12)"')+P(B+hole,'url(#mt)','#0b1318',10,EO)+`<g clip-path="url(#bo)">${P(cc(31,27,538,778,42),'','#d9e5ea',4,'opacity=".45"')}</g>`
  +P('M26 160H42V430L34 440H26zM574 160H558V430L566 440H574z','url(#bn)','#0b1318',5)+P('M26 560H42V730H26zM574 560H558V730H574z','url(#bn)','#0b1318',5)),
 G('window',`<g clip-path="url(#h)">${P(hole,'','#05090c',24,'opacity=".4"')}</g>`+P(hole,'','#0b1318',9)+P('M58 440V462L70 470M542 440V462L530 470','',q.l,5)),
 G('text',P(pan,'url(#pn)','#0b1318',8)+P(cc(64,522,472,246,17),'',q.c,3,'opacity=".6"')+R(5).map(i=>P(`M${250+i*22} 758h10`,'',q.l,4,'opacity=".55"')).join('')),
 G('type',P(cc(54,470,492,34,8),q.x)+`<g clip-path="url(#sf)">${R(22).map(i=>P(`M${40+i*26} 510l24 -46h13l-24 46z`,q.c)).join('')}${P('M54 470H546V477H54z','#fff','','','opacity=".22"')}</g>`+P(cc(54,470,492,34,8),'','#0b1318',7)+P('M214 487L236 462H364L386 487L364 512H236z','url(#mt)','#0b1318',7)+P('M242 470H358','','#fff',4,'opacity=".5"')),
 G('name',P(ban,'#05090c','','','transform="translate(0 9)" opacity=".7"')+P(ban,'url(#bn)','#0b1318',9)+`<g clip-path="url(#b)">${P('M18 30H76L56 136H18zM582 30H524L544 136H582z',q.x,'','','opacity=".55"')}</g>`+P('M84 47H516','','#fff',6,'opacity=".5"')+bolt(44,83,9)+bolt(556,83,9)),
 G('deco',gear(66,776,44,10)+gear(108,808,24,8)+bolt(546,786)+bolt(516,798,6))]},
// D 結晶: 面取りした宝石の枠
d:q=>{const O=[[92,14],[508,14],[582,88],[582,744],[508,818],[92,818],[18,744],[18,88]],I=[[108,52],[492,52],[548,108],[548,724],[492,780],[108,780],[52,724],[52,108]],s=[q.ll,q.c,q.d,q.dd,q.dd,q.d,q.l,mix(q.ll,'#ffffff',.45)];
 const hole=cc(AX+4,AY,AW-8,AH,34),pan=pg([[96,516],[504,516],[534,546],[534,722],[486,768],[114,768],[66,722],[66,546]]);
 const hex=(x,y,r)=>pg(R(6).map(i=>[(x+r*Math.cos(i*1.0472)).toFixed(1),(y+r*Math.sin(i*1.0472)).toFixed(1)]));
 const gem=[[222,492],[256,462],[344,462],[378,492],[344,522],[256,522]],gi=[[246,492],[266,475],[334,475],[354,492],[334,509],[266,509]],gs=[q.l,mix(q.ll,'#ffffff',.4),q.c,q.d,q.dd,q.c];
 const bo=[[6,83],[48,36],[552,36],[594,83],[552,130],[48,130]],bi=[[34,83],[60,53],[540,53],[566,83],[540,113],[60,113]],bs=[q.ll,mix(q.ll,'#ffffff',.5),q.c,q.dd,q.d,q.c];
 const fac=(o,i,c)=>o.map((p,n)=>{const m=(n+1)%o.length;return P(pg([p,o[m],i[m],i[n]]),c[n],q.ink,2.5)}).join('');
 return [lg('bg',q.dd,q.x)+lg('bn',q.c,q.d,'0 0 1 1')+lg('pn',mix(q.x,q.ink,.25),q.x)+cp('h',hole)+cp('p',pan),
 G('body',P(pg(O)+hole,q.ink,'','',EO+' opacity=".5" transform="translate(0 12)"')+P(pg(I)+hole,'url(#bg)','','',EO)+fac(O,I,s)+P('M60 300L18 250V340zM548 430L582 380V480z','#fff','','','opacity=".22"')+P('M52 600L18 560V660zM548 210L582 170V260z',q.ink,'','','opacity=".2"')+P(pg(O),'',q.ink,10)),
 G('window',`<g clip-path="url(#h)">${P(hole,'',q.ink,22,'opacity=".35"')}</g>`+P(hole,'',q.ink,9)+P(cc(AX+10,AY+6,AW-20,AH-12,31),'',q.l,3,'opacity=".8"')),
 G('text',P(pan,'url(#pn)',q.ink,8)+`<g clip-path="url(#p)" opacity=".28">${R(6).map(r=>R(11).map(c=>P(hex(67.5+c*46.5,524+r*53.7+(c%2)*26.85,31),'',q.c,2)).join('')).join('')}</g>`),
 G('type',fac(gem,gi,gs)+P(pg(gi),'url(#bn)',q.ink,2.5)+P(pg(gem),'',q.ink,8)),
 G('name',P(pg(bo),q.ink,'','','transform="translate(0 9)" opacity=".7"')+fac(bo,bi,bs)+P(pg(bi),'url(#bn)',q.ink,2.5)+P('M92 53H190L150 113H72L60 100z','#fff','','','opacity=".16"')+P(pg(bo),'',q.ink,9)),
 G('deco','')]},
// E つると葉: 枠につるが巻きつく。名前の帯は1枚の葉
e:q=>{const hole=rr(AX+2,AY,AW-4,AH,30),B=rr(28,22,544,790,40),pan='M92 512H508C532 512 544 526 543 550C538 620 540 680 544 736C546 768 528 782 500 782H100C72 782 54 768 56 736C60 680 62 620 57 550C56 526 68 512 92 512z';
 const vine=d=>P(d,'',q.ink,25)+P(d,'',q.d,15)+P(d,'',q.c,9,'transform="translate(-2 -2)"')+P(d,'',q.ll,2.5,'transform="translate(-4 -3)" opacity=".8"');
 const leaf=(x,y,r,s=1,f=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s} ${s*f})">${P('M0 0C8 -28 40 -36 74 -10C46 22 14 22 0 0z','url(#lf)',q.ink,7)}${P('M0 0C8 -28 40 -36 74 -10C46 -8 20 -4 0 0z','#fff','','','opacity=".2"')}${P('M4 -1C26 -8 44 -10 62 -10M22 -6L30 -18M38 -9L46 -20M24 -5L34 6M40 -8L50 1','',q.dd,3)}</g>`;
 const ban='M4 86C50 34 110 34 170 36H430C490 34 550 34 596 86C550 138 490 136 430 134H170C110 136 50 138 4 86z';
 return [lg('lf',q.l,q.d,'0 0 1 1')+lg('bg',mix(q.dd,'#3a2a1c',.35),mix(q.x,'#1d130b',.4))+lg('bn',q.l,q.d,'0 0 0 1',q.c)+lg('pn',q.p,q.pp)+cp('h',hole)+cp('b',ban),
 G('body',P(B+hole,q.ink,'','',EO+' opacity=".5" transform="translate(0 12)"')+P(B+hole,'url(#bg)',q.ink,10,EO)+P(rr(39,33,522,768,32),'',q.l,3,'opacity=".35"')),
 G('window',`<g clip-path="url(#h)">${P(hole,'',q.ink,22,'opacity=".32"')}</g>`+P(hole,'',q.ink,9)),
 G('text',P(pan,'url(#pn)',q.ink,8)+P('M96 526H504C522 526 530 534 529 552C524 620 526 680 530 734C531 758 518 768 498 768H102C82 768 69 758 70 734C74 680 76 620 71 552C70 534 78 526 96 526z','',q.c,2.5,'opacity=".45"')),
 G('deco',vine('M44 818C8 770 66 720 36 660C10 606 58 560 36 500C14 440 54 390 34 330C16 276 48 220 40 150')+vine('M556 818C594 764 536 716 564 656C590 600 544 560 564 498C586 440 548 392 566 332C584 276 552 220 560 150')+vine('M36 492C140 466 220 512 300 490C380 468 470 514 564 490')
  +leaf(40,655,-118,.62)+leaf(42,650,14,.82)+leaf(36,335,-24,.86)+leaf(42,250,-108,.5)+leaf(560,655,-62,.6)+leaf(558,650,166,.82,-1)+leaf(564,335,204,.86,-1)+leaf(562,420,-80,.5)+leaf(150,480,-28,.6)+leaf(442,490,24,.62)+leaf(40,800,-8,.95)+leaf(560,802,188,.95,-1)+leaf(80,808,-24,.6)+leaf(520,808,205,.6,-1)),
 G('type',P('M206 490C226 456 374 456 394 490C374 526 226 526 206 490z','url(#bn)',q.ink,8)+P('M240 474C280 466 330 466 362 474','','#fff',5,'opacity=".5"')),
 G('name',P(ban,q.ink,'','','transform="translate(0 9)" opacity=".6"')+P(ban,'url(#bn)',q.ink,10)+`<g clip-path="url(#b)">${P('M4 86C60 100 130 118 300 118S540 100 596 86V150H4z',q.k,'','','opacity=".2"')}</g>`+P('M22 86H92M508 86H578M44 86L66 62M44 86L66 110M68 86L92 60M68 86L92 112M556 86L534 62M556 86L534 110M532 86L508 60M532 86L508 112','',q.dd,4,'opacity=".75"')+P('M130 49H470','','#fff',6,'opacity=".5"'))]},
// F 標本切手: 目打ちのふち・細い線の彫り・明るい紙
f:q=>{const r=10,sX=(560-2*14)/19,sY=(800-2*14)/27.571;let d='M20 16h14';const nx=19,ny=27,gx=(532-nx*2*r)/(nx-1),gy=(772-ny*2*r)/(ny-1);
 const side=(n,g,dx,dy)=>R(n).map(i=>`a${r} ${r} 0 0 0 ${dx*2*r} ${dy*2*r}`+(i<n-1?`l${dx*g} ${dy*g}`:'')).join('');
 d+=side(nx,gx,1,0)+'H580V30'+side(ny,gy,0,1)+'V816H566'+side(nx,gx,-1,0)+'H20V802'+side(ny,gy,0,-1)+'z';
 const hole='M50 92H550V472H50z',ros=(x,y)=>`<g transform="translate(${x} ${y})">${R(8).map(i=>`<ellipse rx="19" ry="7" transform="rotate(${i*22.5})" fill="none" stroke="${q.d}" stroke-width="2.4"/>`).join('')}<circle r="5" fill="${q.d}"/></g>`;
 const wave=(y,a,p)=>'M66 '+y+R(24).map(i=>`q${9.75} ${(i%2?1:-1)*a*p} 19.5 0`).join('');
 return [lg('pp','#fffdf6',q.pp,'0 0 .6 1')+lg('bn',q.c,q.d)+cp('h',hole)+cp('b','M40 40H560V126H40z'),
 G('body',P(d+hole,q.ink,'','',EO+' opacity=".45" transform="translate(3 11)"')+P(d+hole,'url(#pp)',q.ink,6,EO)+P('M40 40H560V792H40z','',q.d,5)+P('M47 47H553V785H47z','',q.c,2)),
 G('window',`<g clip-path="url(#h)">${P(hole,'',q.ink,16,'opacity=".25"')}</g>`+P(hole,'',q.dd,7)),
 G('text',P('M50 500H550V782H50z',q.p,q.d,3)+`<g opacity=".34">${R(4).map(i=>P(wave(516+i*4,9,i%2?1:-1),'',q.c,1.8)+P(wave(766-i*4,9,i%2?1:-1),'',q.c,1.8)).join('')}</g>`+ros(76,756)+ros(524,756)),
 G('type',P('M50 472H550V500H50z',q.d,q.dd,4)+R(30).map(i=>P(`M${60+i*16.6} 477v18`,'',q.l,2,'opacity=".6"')).join('')+`<ellipse cx="300" cy="486" rx="92" ry="29" fill="${q.p}" stroke="${q.dd}" stroke-width="6"/><ellipse cx="300" cy="486" rx="82" ry="21" fill="none" stroke="${q.c}" stroke-width="2.5"/>`),
 G('name',P('M40 40H560V126H40z','url(#bn)',q.dd,5)+`<g clip-path="url(#b)" opacity=".5">${R(9).map(i=>`<circle cx="40" cy="83" r="${14+i*8}" fill="none" stroke="${q.ll}" stroke-width="2"/><circle cx="560" cy="83" r="${14+i*8}" fill="none" stroke="${q.ll}" stroke-width="2"/>`).join('')}</g>`+P('M50 50H550V116H50z','',q.ll,2.5)),
 G('deco','')]}};
const svg=(k,c)=>{const [defs,...g]=KIND[k](pal(COL[c]));return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 840" width="600" height="840"><defs>${defs}</defs>\n${g.join('\n')}\n</svg>\n`};
module.exports={mix,pal,rr,cc,pg,P,lg,cp,G,EO,R};
if(require.main===module){const out=path.join(__dirname,'svg');fs.mkdirSync(out,{recursive:true});let n=0;for(const k in KIND)for(const c in COL){fs.writeFileSync(path.join(out,k+'_'+c+'.svg'),svg(k,c));n++}console.log(n+'枚 → design/cards/svg');}
