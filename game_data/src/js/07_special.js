/* アクティブスキルの割り当てASKは src/data/1_chara/13_special.js */
const isSp=c=>!!c.ask;   // アクティブスキルの技か(盟約などの対象外)
/* ランの状態: アクティブスキルのチャージ。戦闘をまたいで持ち越し、コースクリアか敗北で0に戻す */
const newRun=()=>({ask:Object.fromEntries(Object.keys(ASK).map(o=>[o,0]))});
let RUN=newRun();
const runEnd=()=>{RUN=newRun()};
const askAdd=(o,n)=>{if(TUT)return;const a=ASK[o];if(!a||!PARTY.includes(+o))return;RUN.ask[o]=Math.min(val(a.need),(RUN.ask[o]||0)+n)};   // 編成にいない・スキルのないキャラは貯まらない。必要チャージで止まる
