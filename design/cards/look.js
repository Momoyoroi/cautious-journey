// 案その2の文字: 書体・大きさ・縁取り。枠(svg2/)とは別の部品で、枠の上に重ねる
// f=名前の書体 z=名前の一番大きい字 x,y=右はしと下の線 r=かたむき sk=斜体 fill=[上,下] st=[[縁の色,太さ],…外から順] sh=[影の色,横,下]
// df=説明の書体 dz=字の大きさ dl=行の高さ da=そろえ di=字の色 dn=数字の色 dk=語の色。色の名前(ink,l,…)は、枠と同じ色の表から
const LOOK={
sumi:{n:'1　墨',t:'もとの絵に一番近い形。ふるえる墨の線と、筆の一文字の区切り。太いゴシックに黒い縁と影。',f:"'Dela Gothic One'",z:92,x:768,y:160,fill:['#fff','#eef0ea'],st:[['ink',20]],sh:['ink',6,9],df:"'Zen Kaku Gothic New'",w:900,dz:58,dl:84,da:'start',di:'ink',dn:'#d3301f',dk:'d'},
suisou:{n:'2　水槽',t:'説明の所に水がたまって、水面が区切り。絵が一番上まで広がり、名前は絵の上に浮く。丸い字に二重の縁。',f:"'M PLUS Rounded 1c'",fw:900,z:96,x:770,y:160,fill:['#fff','ll'],st:[['ink',34],['c',18]],sh:['ink',0,8],df:"'M PLUS Rounded 1c'",w:800,dz:58,dl:84,da:'start',di:'#fff',dn:'#ffe04a',dk:'ll'},
ibutsu:{n:'3　遺物',t:'雷文を彫ったふちに金の角。区切りは、宝石の目が付いた金の帯。金色の明朝体で、まん中ぞろえ。',f:"'Shippori Mincho B1'",fw:800,z:96,x:766,y:158,fill:['#fffbe6','#f0c25c'],st:[['ink',20]],sh:['ink',0,7],df:"'Shippori Mincho B1'",w:800,dz:58,dl:84,da:'middle',di:'#fff6dc',dn:'#ffd45e',dk:'ll'},
soukou:{n:'4　装甲',t:'切りかきのある板に、ねじとつなぎ目。区切りは金属のレール。角ばった字をななめに倒す。',f:"'Noto Sans JP'",fw:900,z:92,x:770,y:164,sk:-9,fill:['#fff','#c9d6de'],st:[['ink',22]],sh:['ink',7,7],df:"'Noto Sans JP'",w:800,dz:56,dl:82,da:'start',di:'#eef4f7',dn:'#ffd43b',dk:'l'},
kinshi:{n:'5　菌糸',t:'うねる水玉のふち。きのこの列が区切りで、下に根が伸びる。まるい手書き風の字に太い縁。',f:"'Potta One'",z:92,x:768,y:154,fill:['#fff','pp'],st:[['ink',28]],sh:['ink',0,8],df:"'Zen Maru Gothic'",w:900,dz:58,dl:84,da:'middle',di:'ink',dn:'#d3301f',dk:'d'},
zangeki:{n:'6　斬撃',t:'名前の帯も区切りもななめ。切りさいた光が絵と説明を分ける。とがった字に色の影。',f:"'Reggae One'",z:96,x:768,y:160,r:2.6,fill:['#fff','ll'],st:[['ink',22]],sh:['c',9,10],df:"'M PLUS 1p'",w:800,dz:58,dl:84,da:'start',dy:16,di:'#fff',dn:'#ffe04a',dk:'ll'}};
const TONE={"green":{"c":"#2fb52a","l":"#72cd6e","ll":"#b0e3ae","pp":"#c9e5b2","d":"#208120","ink":"#04180e"},"blue":{"c":"#2f86ee","l":"#72adf3","ll":"#b0d1f9","pp":"#c9d9e5","d":"#205eae","ink":"#051126"},"purple":{"c":"#9457ea","l":"#b68df1","ll":"#d6bff7","pp":"#e3cde4","d":"#683bab","ink":"#100a26"},"gold":{"c":"#f2ae1c","l":"#f6c865","ll":"#fae0a9","pp":"#fce3af","d":"#b67c12","ink":"#2b1705"}};   // make2.js の COL から出した色
