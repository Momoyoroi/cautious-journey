// アイコンの絵(このフォルダの .svg)を、index3.html のCSSに埋め込む。使い方: node design/icons/put.js   (絵を直したら、もう一度動かすだけ)
const fs=require('fs'),D=__dirname+'/',F=D+'../../index3.html',A='/*ICONS*/',B='/*ICONS-END*/';
const enc=s=>s.trim().replace(/'/g,'"').replace(/%/g,'%25').replace(/#/g,'%23').replace(/</g,'%3C').replace(/>/g,'%3E').replace(/\s+/g,' ');
let h=fs.readFileSync(F,'utf8');const i=h.indexOf(A),j=h.indexOf(B);if(i<0||j<0)throw new Error('印がない');
const L=fs.readdirSync(D).filter(f=>f.endsWith('.svg')).sort();
h=h.slice(0,i+A.length)+'\n'+L.map(f=>`svg.i.iP-${f.slice(0,-4)}{background-image:url('data:image/svg+xml,${enc(fs.readFileSync(D+f,'utf8'))}')}`).join('\n')+'\n'+h.slice(j);fs.writeFileSync(F,h);console.log(L.length+'個');
