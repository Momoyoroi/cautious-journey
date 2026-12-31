// カードの文字の見本を作る。使い方: node design/cards/moji/make.js 書体のフォルダ
//   書体のフォルダ = npm の @expo-google-fonts/noto-sans-jp を開いた package。画像はヒラギノの代わりに Noto Sans で出る。card.html を iPhone・iPad で開くとヒラギノ
const {chromium}=require('playwright'),fs=require('fs'),D=__dirname+'/',FD=process.argv[2],b=f=>fs.readFileSync(D+f).toString('base64');
// o=ふちの色(後ろの色を濃くした色)。影は下にごく薄く
const t=(x,y,z,w,a,s,o,ow,sp=0,c='#fffdf6')=>`<text x="${x}" y="${y}" font-size="${z}" font-weight="${w}" text-anchor="${a}" letter-spacing="${sp}" fill="${c}"${o?` stroke="${o}" stroke-width="${ow}" stroke-linejoin="round" paint-order="stroke"`:''} filter="url(#s)">${s}</text>`;
const Y=s=>`<tspan fill="#ffd45a" font-weight="600">${s}</tspan>`,G=s=>`<tspan fill="#8dff5e">${s}</tspan>`;
const L=[`敵全体に${Y(24)}ダメージ。`,`${G('瘴気')}を${Y(3)}与え、`,`${G('弱化')}を${Y(2)}ターン付ける。`,G('使い捨て')];
const page=(face,ff)=>`<!DOCTYPE html><meta charset=utf-8><meta name=viewport content="width=device-width"><style>${face}body{margin:0;background:#11313c}svg{display:block;width:100%;max-width:1060px;height:auto;margin:auto}text{font-family:${ff}}</style><svg viewBox="0 0 1060 1350"><defs><filter id="s" x="-10%" y="-20%" width="120%" height="150%"><feDropShadow dx="0" dy="3" stdDeviation="2" flood-color="#000" flood-opacity=".28"/></filter></defs><image href="data:image/webp;base64,${b('clean.webp')}" width="1060" height="1350"/>
${t(815,226,84,500,'end','大いなる災禍','#0b3a12',17,2)}${t(150,197,158,500,'middle','4','#8a4304',23)}${t(919,139,104,500,'middle','24','#7a0a10',18,1)}
${L.map((s,i)=>t(217,860+i*80,52,500,'start',s,'',0)).join('')}</svg>`;
const F=[[500,'500Medium/NotoSansJP_500Medium'],[600,'600SemiBold/NotoSansJP_600SemiBold']].map(([w,f])=>`@font-face{font-family:H;font-weight:${w};src:url(data:font/ttf;base64,${fs.readFileSync(FD+'/'+f+'.ttf').toString('base64')})}`).join('');
fs.writeFileSync(D+'card.html',page('','"Hiragino Sans","Hiragino Kaku Gothic ProN","Noto Sans JP",sans-serif'));
(async()=>{const br=await chromium.launch(),p=await br.newPage({viewport:{width:1060,height:1350}});await p.setContent(page(F,'H'));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(200);await p.screenshot({path:D+'card.png'});await br.close()})();
