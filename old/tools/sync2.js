// 【今は使わない】前の2つの版(index.html・index2.html)は更新を止めた。本体の index3.html は写しの相手に入れない(古い表で上書きしてしまうため)。
// index2.html(縦画面)の「表とルール」を、index.html から写す道具。
//   node tools/sync2.js          … index2.html の <script id="game"> を、index.html の今の内容に更新する
//   node tools/sync2.js --check  … 写し忘れがないかだけ確かめる(違いがあれば終了コード1)
// 画面の関数(下の UI)は写さない。それは各版の <script id="ui"> に、新しく書いたものがある。
// index.html に新しい「画面の関数」を足した時は、UI に名前を足し、各版の <script id="ui"> にも書く。
const fs=require('fs'),path=require('path'),R=f=>path.resolve(__dirname,'..',f),FILES=['index2.html'];
// (tutBtn と BOXS は、作り直した版では使っていない)
const UI=`bar dB dIn dLb dev devCards devCard devChars devTile devEdit devCnt devChar menu iCard g4 chBtn teamUI charaUI chCards
gDesc eqRow natuOpen shufLabel devShuf choose askBar trTxt cdnTxt svgI IC shdH hpBar pieSvg itRow itH render
stNum stk panel restUI tutBtn tutRewUI ICON cdGrid bigCd upAsk rmAsk nrShow evUI exSheet mapUI shopUI r2txt rewUI2 rewUI
starT indTxt indN indDet scoutScr growHome growUnit devGr gachaUI devGem
applySel tpMark afterRender tpShow tpHide bigShow bigHide pair2 tap onDown onMove onUp msgNow
BOXS uiHp uiParty uiBuff uiRes uiFr uiNR uiPlays cdHtml cdRender cdOpen cdClose cdOn put hbtn titleStart home sortie expeditionList avenge teamHub
itemsUI missionUI uiDeck uiSkills stHtml stRender stOpen stGo stClose quitBtn ovAsk goHome dexBox dexUnk dexEnemyRow dexNrRow dexAllyRow dexCardRow dexUI`.split(/\s+/);
/* 一番外側の文に分ける(文字列・テンプレート・正規表現・コメント・かっこの中は飛ばす) */
function split(s){const out=[];let i=0,n=s.length;
 const cm=()=>{if(s.startsWith('//',i)){const e=s.indexOf('\n',i);i=e<0?n:e;return true}if(s.startsWith('/*',i)){i=s.indexOf('*/',i)+2;return true}return false};
 const str=q=>{i++;while(s[i]!=q){if(s[i]=='\\')i++;else if(q=='`'&&s[i]=='$'&&s[i+1]=='{'){i+=2;skip('}');continue}i++}i++};
 const rx=()=>{i++;let c=false;while(c||s[i]!='/'){if(s[i]=='\\')i++;else if(s[i]=='[')c=true;else if(s[i]==']')c=false;i++}i++;while(/[a-z]/.test(s[i]))i++};
 let prev='';   // 直前の意味のある文字か単語(正規表現の始まりかどうかを見分ける)
 const tok=()=>{const c=s[i];if(c=='"'||c=="'"||c=='`'){str(c);prev='s';return}
  if(c=='/'&&(prev===''||/^[(,=:\[!&|?{};+\-*%~^<>]$/.test(prev)||/^(return|typeof|case|in|of|new|delete|void)$/.test(prev))){rx();prev='r';return}
  if(/[\w$]/.test(c)){let j=i;while(j<n&&/[\w$]/.test(s[j]))j++;prev=s.slice(i,j);i=j;return}
  if(c=='('||c=='['||c=='{'){i++;prev=c;skip({'(':')','[':']','{':'}'}[c]);prev=c=='('?')':c=='['?']':'}';return}
  if(!/\s/.test(c))prev=c;i++};
 function skip(end){while(i<n){if(cm())continue;if(s[i]==end){i++;return}tok()}throw new Error('かっこが閉じていない')}
 for(;;){const lead=i;let headS=-1;for(;;){while(i<n&&/\s/.test(s[i]))i++;if(i>=n)break;const c0=i;if(cm()){if(headS<0)headS=c0;continue}break}
  if(i>=n){if(lead<n)out.push({lead,start:n,end:n,tail:n,kind:'end',names:[]});break}
  const start=i,w=/^(async\s+function\*?|function\*?|const|let|var|class)\b/.exec(s.slice(i,i+40));let kind='x',names=[],parts=null;prev='';
  if(w&&/function/.test(w[1])){kind='fn';i+=w[0].length;while(/\s/.test(s[i]))i++;let j=i;while(/[\w$]/.test(s[j]))j++;names=[s.slice(i,j)];i=j;while(s[i]!='(')i++;i++;skip(')');while(s[i]!='{')i++;i++;skip('}')}
  else{if(w){kind=w[1];i+=w[0].length;parts=[];let p=i;for(;;){if(cm())continue;if(i>=n||s[i]==';'||s[i]==','){parts.push(s.slice(p,i));if(s[i]==','){i++;p=i;prev=',';continue}break}tok()}
    names=parts.map(t=>/^[\s\S]*?([\w$]+)\s*(=|$)/.exec(t.replace(/\/\*[\s\S]*?\*\//g,''))[1])}
   else for(;;){if(cm())continue;if(i>=n||s[i]==';')break;tok()}
   if(s[i]==';')i++}
  let end=i,t=i;while(t<n&&/[ \t]/.test(s[t]))t++;if(s.startsWith('//',t)){t=s.indexOf('\n',t);if(t<0)t=n;end=t}   // 同じ行の後ろのコメントは、その文のもの
  out.push({lead,start,end:i,tail:end,kind,names,parts});i=end}
 return out}
/* 画面の関数を抜いた「表とルール」を作る */
function gameOf(src){const s=/<script>\n?([\s\S]*?)<\/script>/.exec(src)[1],u=new Set(UI),seen=new Set();let o='';
 for(const q of split(s)){const lead=s.slice(q.lead,q.start);
  if(/^\s*(NRAUG\.on=1|titleStart\(\)|document\.addEventListener\()/.test(s.slice(q.start,q.end))){continue}   // 最後の開始と、操作の受け取りは、画面の側に書く
  const rm=q.names.filter(k=>u.has(k));rm.forEach(k=>seen.add(k));
  if(!rm.length){o+=lead+s.slice(q.start,q.tail);continue}
  const keepC=(lead.match(/\/\* =====[\s\S]*?\*\//g)||[]).filter(t=>!/画面/.test(t)).map(t=>'\n'+t).join('');   // 見出しのコメントだけ残す
  if(rm.length==q.names.length){o+=keepC;continue}
  o+=(lead.includes('\n')?lead:'\n'+lead)+q.kind+q.parts.filter((_,k)=>!u.has(q.names[k])).join(',').replace(/^\s*/,' ')+';'}
 return {code:o.trim()+'\n',miss:UI.filter(k=>!seen.has(k))}}
if(require.main===module){const chk=process.argv.includes('--check'),{code,miss}=gameOf(fs.readFileSync(R('index.html'),'utf8'));let ng=miss.length;
 if(miss.length)console.log('index.html に無い名前(UI の表を直す): '+miss.join(' '));
 for(const F of FILES){const dst=fs.readFileSync(R(F),'utf8'),m=/(<script id="game">\n)([\s\S]*?)(<\/script>)/.exec(dst);if(!m){console.log(F+' に <script id="game"> がない');ng++;continue}
  const ui=(/<script id="ui">\n([\s\S]*?)<\/script>/.exec(dst)||[])[1]||'',have=new Set(split(ui).flatMap(q=>q.names)),lack=UI.filter(k=>!have.has(k)&&!/^(tutBtn|BOXS)$/.test(k)),same=m[2]===code;
  if(lack.length){console.log(F+' の画面に無い関数: '+lack.join(' '));ng++}
  if(chk){console.log(F+': 表とルールは index.html と'+(same?'同じ':'違う(node tools/sync2.js で写す)'));if(!same)ng++;continue}
  if(!same)fs.writeFileSync(R(F),dst.replace(m[0],()=>m[1]+code+m[3]));
  console.log(F+': '+(same?'変更なし':'表とルールを更新した'))}
 if(chk)process.exit(ng?1:0)}
module.exports={split,gameOf,UI};
