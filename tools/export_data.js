// ゲームの表(データ)を JSON に書き出す。使い方: node tools/export_data.js   (playwright が必要)
// 本格版(別のエンジン)へ移る時に、表の中身をそのまま読み込めるようにするためのもの。ゲーム本体(index3.html)は変えない。
// 可変値 V(x)={b:基準,m:[補正...]} は、今の値(数値)にして書き出す。関数は書き出さない。出力先: data/<表の名前>.json と data/_index.json
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const TABLES=['T','ENEMY','NR','SPECIES','SPECIES_DEF','START_PARTY','ASK','CTR','SCOUT','SCSP','LAB','RPOOL','RARE','CTX','UTX','RW','ETR','EPT','FSET','PSP','EXP','UPC','SPT','MAP','POOL','COURSE_N','CFG','ST','ENCH','LVT','LVN','LVGOOD','R2','EVT','GATE','UPG','FR','GR','SHOP','REST_RATE','GEM','GACHA','EQUIP','TUTD','TIMING','CAT_CC','OPX','PASV','LVCAP','RSET','UNITS','STMIN','STAGE_N','SHUF','NRDMG','ENN','KWLV','INI_STAR','UPC_PW','BASE','NEED'];
(async()=>{const b=await chromium.launch();const p=await b.newPage();
 await p.goto('file://'+path.resolve(__dirname,'../index3.html'));await p.waitForTimeout(300);
 const d=await p.evaluate(names=>{const isV=x=>x&&typeof x=='object'&&!Array.isArray(x)&&Object.keys(x).length==2&&'b'in x&&Array.isArray(x.m);
  const conv=x=>isV(x)?val(x):Array.isArray(x)?x.map(conv):x&&typeof x=='object'?Object.fromEntries(Object.entries(x).filter(([k,v])=>typeof v!='function').map(([k,v])=>[k,conv(v)])):typeof x=='function'?undefined:x;
  const out={},miss=[];names.forEach(n=>{let v;try{v=eval(n)}catch(e){miss.push(n);return}out[n]=conv(v)});return {out,miss}},TABLES);
 const dir=path.resolve(__dirname,'../data');fs.mkdirSync(dir,{recursive:true});
 Object.entries(d.out).forEach(([n,v])=>fs.writeFileSync(path.join(dir,n+'.json'),JSON.stringify(v,null,1)+'\n'));
 fs.writeFileSync(path.join(dir,'_index.json'),JSON.stringify({note:'node tools/export_data.js で作成。手で直さない(元は index3.html の表)',tables:Object.keys(d.out),missing:d.miss},null,1)+'\n');
 const g=path.resolve(__dirname,'../godot/data');if(fs.existsSync(path.dirname(g))){fs.mkdirSync(g,{recursive:true});fs.writeFileSync(path.join(g,'tables.json'),JSON.stringify(d.out)+'\n')}   // Godot版が読む分(同じ中身を1つにまとめたもの)
 console.log('書き出し: '+Object.keys(d.out).length+'個'+(d.miss.length?' / 見つからない: '+d.miss.join(','):''));await b.close()})();
