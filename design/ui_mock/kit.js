/* アイコン(本体の表 IC から写した物) */
const IC={
 atk:`<path d='M21.8 2.2l-1.100 6.300L11.200 18 6 12.800l9.500-9.500zM4.700 12.100l7.200 7.200-2.100 1.400-2.100-2.100-3.600 3.500-2.200-2.200 3.500-3.600-2.100-2.100z'/>`,
 all:`<path d='M1.800 17.500L8.600 2.800l3.300 1.300-5.700 15.200zM8.600 21l7-16.600 3.300 1.300-5.900 17zM15.800 22l3.600-9.200 3 1.200-2.700 9.200z'/>`,
 blk:`<path d='M12 1.800l8.800 3.100v6.600c0 5.100-3.600 8.900-8.800 10.800-5.200-1.900-8.800-5.700-8.800-10.800V4.900z'/>`,
 hp:`<path d='M12 21.500C5 16 1.800 12.300 1.800 8.200A5.400 5.400 0 0112 5.700a5.400 5.400 0 0110.200 2.500c0 4.100-3.200 7.800-10.200 13.300z'/>`,
 up:`<path d='M12 2l9.500 10h-5.300v10H7.800V12H2.500z'/>`,
 down:`<path d='M12 22l9.500-10h-5.300V2H7.800v10H2.500z'/>`,
 card:`<path d='M9.600 1.500l11.200 2.600-3.700 16-2.100-.5V7.500a2 2 0 00-2-2H8.700zM3 7.200h10.500V22.500H3z'/>`,
 deck:`<path d='M6.500 2h11v2.600h-11zM4.700 6h14.600v2.600H4.700zM3 10h18v12H3z'/>`,
 disc:`<path d='M8 1.500h8v8h4.800L12 18.300 3.200 9.500H8zM3 19.700h18v2.800H3z'/>`,
 shuf:`<g fill='none' stroke='currentColor' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'><path d='M2.500 6H6c4 0 7 12 11 12h4M2.500 18H6c4 0 7-12 11-12h4M18.300 2.800L21.500 6l-3.200 3.200M18.300 14.800l3.200 3.200-3.200 3.200'/></g>`,
 pas:`<g fill='none' stroke='currentColor' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'><path d='M12 12C9.800 9 8.300 7.700 6.300 7.700a4.300 4.300 0 000 8.600c2 0 3.500-1.300 5.700-4.300s3.700-4.300 5.700-4.300a4.300 4.300 0 010 8.600c-2 0-3.500-1.300-5.700-4.300z'/></g>`,
 abi:`<path d='M12 1l3 8 8 3-8 3-3 8-3-8-8-3 8-3z'/>`,
 jam:`<path fill-rule='evenodd' d='M12 1.500a10.500 10.500 0 100 21 10.500 10.500 0 000-21zM8.300 6.200L12 9.900l3.700-3.700 2.100 2.100L14.100 12l3.700 3.700-2.100 2.100-3.700-3.700-3.700 3.700-2.100-2.100L9.900 12 6.200 8.300z'/>`,
 skill:`<path fill-rule='evenodd' d='M12 1a11 11 0 100 22 11 11 0 000-22zm2.400 3.300l-1.700 6h4.500L9.600 19.700l1.700-6.200H6.800z'/>`,
 ri:`<circle cx='12' cy='12' r='5.800'/><path d='M17.500 7.200c3.300-.9 5.300-.7 5.700.5.7 2.100-4 5.700-10.400 7.900S1.500 18.200.8 16.100c-.4-1.200 1-2.900 3.700-4.700' fill='none' stroke='currentColor' stroke-width='2.200' stroke-linecap='round'/>`,
 sho:`<path d='M6.500 15.500A4.700 4.700 0 016 6.200 6.300 6.300 0 0118 7a4.300 4.300 0 01-.3 8.500z'/><circle cx='7' cy='19.700' r='1.900'/><circle cx='12.500' cy='20.800' r='1.500'/><circle cx='17.300' cy='19.300' r='1.800'/>`,
 coin:`<path fill-rule='evenodd' d='M12 1a11 11 0 100 22 11 11 0 000-22zm-1.200 17.500v-5.200C7.600 13.200 5.500 11.200 5.500 8c3 0 5 1.400 5.900 3.800C12.200 8.900 14.600 7.300 18.200 7.300c0 3.700-2 6-5 6v5.200z'/>`,
 gate:`<path fill-rule='evenodd' d='M3 22V11a9 9 0 0118 0v11h-4.500V11.200a4.500 4.500 0 00-9 0V22z'/><path d='M12 10.500l1.400 3.300 3.300 1.400-3.300 1.400L12 19.900l-1.400-3.300-3.300-1.400 3.300-1.400z'/>`,
 gem:`<path d='M6.500 2.500h11L22.500 9 12 22 1.500 9z'/><path d='M6.500 2.500L9 9l3 13M17.500 2.500L15 9l-3 13M1.500 9h21' fill='none' stroke='#0a1f2b' stroke-opacity='.45' stroke-width='1.300'/>`,
 xp:`<path fill-rule='evenodd' d='M12 1l9.500 5.500v11L12 23l-9.500-5.500v-11zM12 5.800L6.500 11.500h3.300v6h4.400v-6h3.300z'/>`,
 box:`<path fill-rule='evenodd' d='M12 1.500l10 5.200v10.600l-10 5.200-10-5.200V6.700zm0 3L6.600 7.300 12 10.100l5.400-2.800zM4.500 9.400v6.400l6.200 3.200v-6.400zm15 0l-6.200 3.200V19l6.200-3.200z'/>`,
 team:`<path d='M8 2.800a4.200 4.200 0 110 8.400 4.200 4.200 0 010-8.400zM.8 21c0-5 2.900-8 7.200-8s7.200 3 7.200 8zM16.800 4.800a3.500 3.500 0 110 7 3.500 3.500 0 010-7zM17 21c0-3.200-.8-5.700-2.300-7.500.6-.2 1.300-.300 2.100-.300 3.700 0 6.400 2.800 6.400 7.800z'/>`,
 gacha:`<g transform='rotate(36 12.500 13)'><path d='M7.200 12.300V8.300a5.300 5.300 0 0110.600 0v4z'/><path d='M8.600 14.300v3.400a3.900 3.900 0 007.800 0v-3.400z' fill='none' stroke='currentColor' stroke-width='2.600'/></g><path d='M5 1.800l1.100 2.600 2.600 1.100-2.600 1.100L5 9.200 3.900 6.600 1.300 5.500l2.600-1.100z'/>`,
 item:`<path d='M8.300 1.500h7.400L17.500 6h-11zM6.800 7.800h10.400c3.500 2.700 5.300 6 5.300 9.200 0 3.900-3 5.500-10.500 5.500S1.500 20.900 1.500 17c0-3.200 1.800-6.500 5.300-9.200z'/>`,
 dex:`<path d='M11 5.600C8.500 3.600 5.300 3 1.500 3.400v15.100c3.800-.400 7 .2 9.500 2.200zM13 5.600c2.500-2 5.700-2.600 9.500-2.200v15.100c-3.800-.400-7 .2-9.500 2.200z'/>`,
 gear:`<path fill-rule='evenodd' d='M9.87 3.98L10.11 0.96L13.89 0.96L14.13 3.98L16.16 4.82L18.47 2.85L21.15 5.53L19.18 7.84L20.02 9.87L23.04 10.11L23.04 13.89L20.02 14.13L19.18 16.16L21.15 18.47L18.47 21.15L16.16 19.18L14.13 20.02L13.89 23.04L10.11 23.04L9.87 20.02L7.84 19.18L5.53 21.15L2.85 18.47L4.82 16.16L3.98 14.13L0.96 13.89L0.96 10.11L3.98 9.87L4.82 7.84L2.85 5.53L5.53 2.85L7.84 4.82ZM12 8.200a3.800 3.800 0 100 7.600 3.800 3.800 0 000-7.600z'/>`,
 home:`<path d='M12 2.200L1.800 11.300h2.900v9.900h5.200v-6.400h4.200v6.400h5.200v-9.900h2.900z'/>`,
 back:`<path d='M11.500 3L2 12l9.500 9v-5.500H22v-7H11.500z'/>`,
 next:`<path d='M12.500 3L22 12l-9.500 9v-5.500H2v-7h10.500z'/>`,
 ok:`<g fill='none' stroke='currentColor' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'><path d='M4 12.500l5.500 5.500L20.500 6'/></g>`,
 x:`<g fill='none' stroke='currentColor' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'><path d='M5 5l14 14M19 5L5 19'/></g>`,
 plus:`<g fill='none' stroke='currentColor' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'><path d='M12 4v16M4 12h16'/></g>`,
 stat:`<g fill='none' stroke='currentColor' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'><path d='M4 5.500h16M4 12h16M4 18.500h9'/></g>`,
 lock:`<path fill-rule='evenodd' d='M6.500 9.500V7a5.500 5.500 0 0111 0v2.500H19a1.500 1.500 0 011.500 1.500v10a1.500 1.500 0 01-1.500 1.500H5A1.500 1.500 0 013.500 21V11A1.500 1.500 0 015 9.500zm3 0h5V7a2.500 2.500 0 00-5 0z'/>`,
 star:`<path d='M12 1.500l3.200 6.900 7.500.9-5.600 5.100 1.500 7.400L12 18.100l-6.600 3.700 1.500-7.400L1.300 9.300l7.500-.900z'/>`,
 sw:`<path fill-rule='evenodd' d='M12 1.500c-5.800 0-9.700 4-9.700 9.100 0 3 1.400 5.200 3.700 6.500V20a2 2 0 002 2h8a2 2 0 002-2v-2.900c2.300-1.300 3.700-3.500 3.700-6.500 0-5.100-3.900-9.100-9.700-9.100zM8.200 8.700a2.500 2.500 0 110 5 2.500 2.500 0 010-5zm7.600 0a2.500 2.500 0 110 5 2.500 2.500 0 010-5zM12 14l1.700 2.800h-3.400z'/>`,
 boss:`<path d='M1.800 6.200l5.400 4.100L12 2l4.800 8.300 5.400-4.100-2.300 11.800H4.100zM4.300 19.500h15.400v2.700H4.300z'/>`,
 shop:`<path d='M5.500 14.500h13L17 22.500H7zM10.700 13.200V10C7 10 4.500 7.800 4.500 4.200c3.700 0 6.200 1.600 7 4.400.7-3.500 3.500-5.600 8-5.600 0 4.400-2.600 7-6.300 7v3.200z'/>`,
 rest:`<path d='M12 1.500c.5 3.300 5 5 5 9.300a5 5 0 01-10 0c0-1.800.8-3.100 1.900-4 .2 1.300.8 2.100 1.700 2.300C10.300 6.300 10.700 3.700 12 1.500zM2.500 17.200l1-2.400 18 6-1 2.400zM21.500 17.200l-1-2.400-7 2.300 3.300 1.200zM2.500 20.800l1 2.400 6.200-2-3.400-1.200z'/>`,
 ev:`<g fill='none' stroke='currentColor' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'><path stroke-width='3.600' d='M7.500 8.300a4.500 4.500 0 119 0c0 3.300-4.500 3.600-4.500 7M12 20.500v.010'/></g>`,
 trash:`<path d='M8 1.500h8l1 2.500h4.500v3h-19V4H7zM4.300 8.500h15.400L18.200 22.500H5.800z'/>`,
 forge:`<path d='M12 1.500l9 8.500h-5v4H8v-4H3zM8 15.700h8v2.600H8zM8 20h8v2.500H8z'/>`,
 map:`<path fill-rule='evenodd' d='M8.500 2.500l7 3 6-2.500v15.500l-6 3-7-3-6 2.500V5.500zm.3 3.300v10.700l6.400 2.700V8.500z'/>`,
 hand:`<path d='M8.700 11.500V3.700a2.200 2.200 0 014.400 0v5.900l5.700 1.300a2.700 2.700 0 012 3.100l-1 5.800a3.200 3.200 0 01-3.100 2.700h-5a4.300 4.300 0 01-3.500-1.900l-4.700-6.400c-.900-1.300.6-3 2-2.300z'/>`,
 nr:`<path fill-rule='evenodd' d='M12 .8l9.700 5.600v11.200L12 23.200l-9.700-5.600V6.400zM17.500 6.500C10.500 6.700 6.800 9.700 7 14.300l-1.200 2.200 1.800 1L8.700 15.700c4.800.8 8.300-2.500 8.800-9.200z'/>`,
 info:`<path fill-rule='evenodd' d='M12 1a11 11 0 100 22 11 11 0 000-22zm-1.700 9.300h3.400v7.700h-3.400zM12 5.200a1.900 1.900 0 110 3.800 1.900 1.900 0 010-3.800z'/>`,
 bomb:`<path d='M9.800 7.500a7.600 7.600 0 110 15.200 7.600 7.600 0 010-15.200zM14.800 7.700l2.100-2.100 2 2-2.100 2.100zM18.500 5.200l.8-4 1.300 2.600 2.900.2-2.100 2 .4 2.900z'/>`,
 tgt:`<g fill='none' stroke='currentColor' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'><circle cx='12' cy='12' r='7'/><path d='M12 1.800v5M12 17.200v5M1.800 12h5M17.200 12h5'/></g>`};
const I=(k,s='')=>`<svg class="i ${s}" viewBox="0 0 24 24" aria-hidden="true">${IC[k]||IC.info}</svg>`, IN=k=>I(k,'in');
const px=(x,y,w,h)=>`left:${x}px;top:${y}px;`+(w!=null?`width:${w}px;`:'')+(h!=null?`height:${h}px;`:'');

/* ===== 影絵(仮の生き物)。100×100の箱、足もとは96。形だけの目印で、キャラのデザインではない ===== */
const SH={
 beast:['M12 95 L15 66 C11 54 19 43 34 42 L56 41 C57 27 66 17 78 19 L80 7 L87 18 C96 22 99 31 96 40 L88 45 C86 53 82 59 79 63 L80 95 L69 95 L66 72 L35 74 L28 95 Z M14 62 C1 60 -1 45 5 33 C9 45 11 50 20 50 Z',[84,30]],
 bird:['M47 95 L45 80 C26 78 14 62 18 43 C21 25 40 15 57 21 C60 11 74 9 80 20 L95 28 L80 34 C83 56 73 75 57 80 L60 95 Z M20 48 L-1 38 L16 62 Z',[70,24]],
 fish:['M5 58 C18 30 56 24 76 50 L97 33 L92 57 L97 81 L76 65 C56 90 18 86 5 58 Z M36 34 L52 16 L58 36 Z M34 78 L30 95 L48 95 L50 80 Z',[22,54]],
 mush:['M4 54 C4 22 30 6 52 7 C76 8 97 26 96 54 C84 61 66 61 64 60 C66 74 70 86 68 95 L33 95 C31 86 36 74 37 60 C28 61 14 61 4 54 Z',[43,74]],
 dome:['M3 92 C-1 56 24 30 54 30 C83 30 98 56 96 92 L82 95 L76 86 L24 86 L18 95 Z M76 44 C88 34 101 40 99 54 C98 64 90 68 82 66 Z',[90,49]],
 wing:['M50 95 L43 76 C36 74 33 66 34 58 C16 66 2 56 0 38 C18 36 32 40 40 48 C38 34 42 22 50 22 C58 22 62 34 60 48 C68 40 82 36 100 38 C98 56 84 66 66 58 C67 66 64 74 57 76 Z M43 24 L36 8 M57 24 L64 8',[50,34]],
 bot:['M20 95 L20 74 L10 74 L10 44 L24 44 L24 26 L40 26 L40 12 L60 12 L60 26 L76 26 L76 44 L90 44 L90 74 L80 74 L80 95 L62 95 L62 80 L38 80 L38 95 Z',[50,42]]};
const CR=(k,x,b,s,c,o={})=>{const [d,e]=SH[k],id='u'+(CR.n=(CR.n||0)+1);return `<div class="cr ${o.cls||''}" ${o.a||''} style="left:${x-s/2}px;top:${b-s}px;width:${s}px;height:${s}px;${o.st||''}"><span class="sh"></span><svg viewBox="-4 0 108 100" ${o.f?'style="transform:scaleX(-1)"':''}><clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${c}" stroke="var(--ink)" stroke-width="${o.sw==null?3:o.sw}" stroke-linejoin="round"/><g clip-path="url(#${id})"><path d="M-10 66 C30 56 60 74 110 58 V110 H-10 Z" fill="#000" opacity=".2"/><path d="${d}" fill="none" stroke="#fff" stroke-width="5" opacity=".3" transform="translate(-3 -4)"/></g>${o.dk?'':`<circle cx="${e[0]}" cy="${e[1]}" r="4.600" fill="#fff"/><circle cx="${e[0]+1}" cy="${e[1]}" r="2.300" fill="#0b1418"/>`}</svg>${o.in||''}</div>`};
/* 見本に出す味方4体と敵(名前は本体のもの、形は仮) */
const AL=[['レイヨー','#e8663d','beast'],['コーデンス','#d9b02c','wing'],['ニワギョ','#3b8fd0','fish'],['タイヤレス','#8f68d8','bird']];
const EN=[['ズシンガメ','#5fae62','dome',225,42],['ジャックメイト','#8b97a5','bot',255,'42×2'],['ネムリダケ','#c06ab0','mush',165,39]];

/* ===== カード ===== k: 1オフェンス 2ディフェンス 3パッシブ 4アビリティ 5妨害 */
const CS={atk:{n:'通常攻撃',c:1,k:1,i:'atk',v:'atk 15',t:'敵に15ダメージ'},def:{n:'防御',c:1,k:2,i:'blk',v:'blk 15',t:'バリア15を得る'},dl:{n:'防御大',c:2,k:2,i:'blk',v:'blk 38',t:'バリア38を得る'},den:{n:'電荷分離',c:1,k:4,i:'skill',v:'skill +1',t:'即着雷のチャージを1得る'},miz:{n:'水切り',c:1,k:1,i:'all',v:'atk 8×3',t:'ランダムな敵に8ダメージを3回'},ran:{n:'乱れ撃ち',c:2,k:1,i:'all',v:'atk 9×4',t:'ランダムな敵に9ダメージを4回'},yuu:{n:'勇猛',c:2,k:3,i:'pas',v:'up 10%',t:'毎ターン開始時、増強10%を得る'},hal:{n:'ハロウ',c:0,k:1,i:'ri',v:'atk 24',t:'理力1を使い、敵に24ダメージ'},dok:{n:'毒づく',c:1,k:4,i:'sho',v:'sho 6',t:'敵に瘴気6を与える'},sai:{n:'最後の一枚',c:2,k:1,i:'atk',v:'atk 60',t:'手番の最後に使うと、敵に60ダメージ',ra:1},hir:{n:'広げる',c:2,k:4,i:'abi',v:'all ×2',t:'敵1体のデバフを、ほかの敵にも付ける',ra:1},you:{n:'様子見',c:1,k:2,i:'blk',v:'blk 10',t:'バリア10を得る。攻撃の予告がなければ、次のターンのスタミナ+1'},jun:{n:'駄物',c:1,k:5,i:'jam',v:'',t:'使うと消滅する'}};
const vH=v=>{const [i,n]=v.split(' ');return n==null?'':`<span class="nu ${({atk:'at',blk:'bl',hp:'gd'})[i]||'st1'}">${I(i)}${n}</span>`};
const CD=(id,x,y,w,o={})=>{const c={...CS[id],...(o.c||{})},a=o.ow==null?null:AL[o.ow];return `<div class="cd${c.ra?' ra':''}${o.ln?' ln':''} ${o.cls||''}" data-k="${c.k}" ${o.a||''} style="left:${x}px;top:${y}px;--w:${w};${o.ra?'--ra:'+o.ra+';':''}${o.st||''}"><span class="nm"><b>${c.n}</b></span><span class="cc"><b>${c.c}</b></span>${a?`<span class="ow" style="--c:${a[1]}"></span>`:''}<span class="ar">${I(c.i)}</span>${vH(c.v)}<span class="tx fl">${c.t}</span></div>`};
/* 場の5列×3段(手前から)。どの戦闘の案も、この並びを使う */
const FLD=[['atk','def','atk'],['miz','atk','def'],['def','dl','den'],['ran','def','atk'],['den','atk','sai']],OWN=[0,2,1,3,1];

/* ===== 小さな部品 ===== */
const B=(t,x,y,w,h,c='',a='')=>`<div class="b ${c}${w<64||h<34?' sm':''}" ${a} style="${px(x,y,w,h)}"><span>${t}</span></div>`;
const P=(x,y,w,h,s='',c='')=>`<div class="p ${c}" style="${px(x,y,w,h)}">${s}</div>`;
const T=(t,x,y,s,c='',st='',a='')=>`<div class="t ${c}" ${a} style="left:${x}px;top:${y}px;font-size:${s}px;${st}">${t}</div>`;
const HB=(x,y,w,r,h=10,c='',x2=0)=>`<div class="hb ${c}" style="${px(x,y,w,h)}"><i style="width:${r}%"></i>${x2?`<i class="x" style="left:${r-x2}%;width:${x2}%"></i>`:''}</div>`;
const CP=(i,t,x,y,c,a='')=>`<div class="cp" ${a} style="left:${x}px;top:${y}px"><span style="color:${c||'var(--hi)'}">${IN(i)}</span><b>${t}</b></div>`;
const PIE=(x,y,s,n=6,m=6)=>{let p='';for(let i=0;i<m;i++){const a=(i/m*360-90+4)*Math.PI/180,b=((i+1)/m*360-90-4)*Math.PI/180,q=(r,t)=>(50+Math.cos(t)*r).toFixed(1)+' '+(50+Math.sin(t)*r).toFixed(1);p+=`<path d="M${q(48,a)} A48 48 0 0 1 ${q(48,b)} L${q(29,b)} A29 29 0 0 0 ${q(29,a)} Z" fill="${i<n?'var(--co)':'#0006'}" stroke="var(--ink)" stroke-width="3"/>`}return `<div class="pi" data-r="pie" style="${px(x,y,s,s)}"><svg viewBox="0 0 100 100" style="width:100%;height:100%"><circle cx="50" cy="50" r="30" fill="var(--pn)" stroke="var(--ink)" stroke-width="3"/>${p}</svg><b class="n" style="left:0;right:0;top:${s*.27}px;text-align:center;font:var(--wth) ${s*.4}px/1 var(--fn)">${n}</b></div>`};
/* 上の行: 名前 + HP + 養貨 + 状況 */
const TOP=(i,t,x='')=>`<div data-r="top" style="${px(0,0,844,48)}background:linear-gradient(var(--pn),#0000)"></div>${T(IN(i)+' '+t,20,13,20,'h')}${CP('hp','HP 312/400',230,12,'var(--gd)','data-r="hp"')}${CP('coin','養貨 68',372,12,'#9fc22c','data-r="coin"')}${B(IN('stat')+' 状況',744,10,84,30)}${x}`;

/* ===== 背景(見た目の色で塗り分ける仮の景色) ===== kind: works=戦場 green=温室 camp=焚き火 gate=門 dark=何も無い暗がり */
const BG=(kind='works',o={})=>{let s=7;const R=()=>(s=(s*16807)%2147483647)/2147483647,g=[],rc=(x,y,w,h,f,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${e}/>`,F=o.floor||250;
 const chim=(x,w,h,f,b=F)=>`<path d="M${x} ${b} L${x+w*.12} ${b-h} H${x+w*.88} L${x+w} ${b} Z" fill="${f}"/>`+rc(x,b-h,w,7,f)+rc(x+w*.08,b-h*.8,w*.84,4,f,'opacity=".7"');
 const mu=(x,b,z,f)=>`<path d="M${x-30*z} ${b-46*z} C${x-30*z} ${b-80*z} ${x+30*z} ${b-80*z} ${x+30*z} ${b-46*z} C${x+16*z} ${b-40*z} ${x+8*z} ${b-41*z} ${x+7*z} ${b-41*z} L${x+10*z} ${b} H${x-10*z} L${x-7*z} ${b-41*z} C${x-10*z} ${b-41*z} ${x-20*z} ${b-40*z} ${x-30*z} ${b-46*z} Z" fill="${f}"/>`;
 const leaf=(x,b,h,a,f)=>`<path d="M0 0 C${h*.28} ${-h*.3} ${h*.24} ${-h*.75} 0 ${-h} C${-h*.24} ${-h*.75} ${-h*.28} ${-h*.3} 0 0 Z" transform="translate(${x} ${b}) rotate(${a})" fill="${f}"/>`;
 const tuft=(x,b,h,f)=>[-38,-14,10,34].map(a=>leaf(x,b,h*(.7+R()*.5),a+R()*8,f)).join('');
 g.push(`<defs><linearGradient id="sk${CR.n=(CR.n||0)+1}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--s0)"/><stop offset="1" stop-color="var(--s1)"/></linearGradient><radialGradient id="gw${CR.n}"><stop offset="0" stop-color="var(--gl)" stop-opacity=".55"/><stop offset="1" stop-color="var(--gl)" stop-opacity="0"/></radialGradient></defs>`,rc(0,0,844,390,`url(#sk${CR.n})`));
 const glow=(x,y,r,op=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#gw${CR.n})" opacity="${op}"/>`;
 if(kind=='works'){g.push(glow(o.gx||560,110,220,.8),`<circle cx="${o.gx||560}" cy="92" r="34" fill="var(--gl)" opacity=".5"/>`);
  g.push(rc(0,F-58,844,60,'var(--s2)'),chim(60,34,170,'var(--s2)'),chim(112,26,128,'var(--s2)'),chim(700,38,186,'var(--s2)'),chim(752,24,120,'var(--s2)'),`<path d="M330 ${F-56} a58 58 0 0 1 116 0 z M612 ${F-56} v-44 l30 -16 v16 l30 -16 v60 z M190 ${F-56} v-66 h54 v66 z" fill="var(--s2)"/>`);
  g.push(`<g fill="none" stroke="var(--s3)" stroke-width="15" stroke-linejoin="round"><path d="M-10 ${F-74} H150 V${F-18} M860 ${F-92} H652 V${F-20}"/></g>`,[[136,F-52],[-2+70,F-74],[652,F-60],[740,F-92]].map(q=>rc(q[0]-11,q[1]-11,22,22,'var(--s3)')).join(''),mu(40,F+4,1.5,'var(--s3)'),mu(96,F+4,.8,'var(--s3)'),mu(806,F+4,1.7,'var(--s3)'),mu(748,F+4,.9,'var(--s3)'));
  g.push(rc(0,F,844,390-F,'var(--s5)'),rc(0,F,844,5,'var(--s3)'),Array.from({length:9},(_,i)=>`<path d="M${i*106-20} ${F+5} L${(i*106-20-422)*1.9+422} 390" stroke="var(--s3)" stroke-width="2" opacity=".5"/>`).join(''),tuft(14,F+12,46,'var(--s4)'),tuft(832,F+12,52,'var(--s4)'))}
 if(kind=='green'){g.push(glow(430,60,300,.9),`<g fill="none" stroke="var(--s2)" stroke-width="6"><path d="M-10 170 C140 10 700 10 854 170 M130 80 V260 M300 38 V260 M470 28 V260 M640 56 V260 M770 110 V260 M0 170 H844"/></g>`,rc(0,F,844,390-F,'var(--s5)'),rc(0,F-26,844,28,'var(--s3)'),[30,90,180,250,360,520,600,690,790].map((x,i)=>tuft(x,F-20,40+R()*50,i%2?'var(--s3)':'var(--s2)')).join(''),tuft(10,F+30,90,'var(--s4)'),tuft(830,F+30,100,'var(--s4)'))}
 if(kind=='camp'){g.push(rc(0,0,844,390,'var(--s4)','opacity=".55"'),glow(o.gx||422,F-10,300,1),chim(90,40,200,'var(--s4)'),chim(680,46,220,'var(--s4)'),mu(210,F,1.4,'var(--s3)'),mu(640,F,1.7,'var(--s3)'),rc(0,F,844,390-F,'var(--s5)'),tuft(20,F+14,60,'var(--s4)'),tuft(820,F+14,64,'var(--s4)'))}
 if(kind=='gate'){g.push(rc(0,0,844,390,'var(--s4)','opacity=".45"'),glow(422,150,330,1),[210,160,112].map((r,i)=>`<path d="M${422-r} 330 V${150} a${r} ${r} 0 0 1 ${2*r} 0 V330" fill="none" stroke="var(--s${2+i%2})" stroke-width="${16-i*3}"/>`).join(''),rc(0,F+60,844,120,'var(--s5)'),tuft(60,F+70,70,'var(--s4)'),tuft(790,F+70,80,'var(--s4)'))}
 if(kind=='dark')g.push(rc(0,0,844,390,'var(--s4)','opacity=".5"'),glow(o.gx||422,o.gy||160,320,.7));
 return `<svg data-r="bg" style="left:0;top:0;width:844px;height:390px;position:absolute" viewBox="0 0 844 390">${g.join('')}${o.in||''}</svg>`};
