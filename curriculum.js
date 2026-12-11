/* 2026-12-10; mapping is editorial, not an official curriculum endorsement. */
(function(g){
const current={id:'JP-ES-JA-2017',status:'告示済・現行',url:'https://www.mext.go.jp/content/1413522_001.pdf',checked:'2026-12-10',locator:'第2章第1節 国語 第2 C(1) 読むこと（冊子p31,34,37）'};
const next={id:'JP-ES-JA-NEXT-20261207-DRAFT',status:'答申案・未告示',url:'https://www.mext.go.jp/content/20261207-mxt_kyoiku01-000053902_03.pdf',checked:'2026-12-10',locator:'国語 pp.133–145、特に134–135,137–138,142–145'};
const codes=['アイイ','アウウ','アアイ','ウウウ','イエオ','アアウ','イエイ','アアア','アウア','イエオ','ウアウ','アウア','アアオ','ウウウ'];
const units={1:['順序','根拠','行動','中心文'],2:['接続語','理由','行動','指示語','条件','根拠'],3:['心情','理由','接続語','指示語','中心文','複数解釈','語彙'],4:['理由','構成','中心文','行動','心情','事実と意見','資料比較','複数解釈','語彙'],5:['要旨','構成','条件','事実と意見','資料比較','心情','表現','複数解釈'],6:['資料比較','事実と意見','要旨','条件','構成','複数解釈']};
/* Add the new grade-six literary skills only when that catalogue is loaded. */
for(const skill of ['心情','表現'])if((g.PASSAGES||[]).some(p=>p.grade===6&&p.questions.some(q=>q.skill===skill)))units[6].push(skill);
const goals={1:'だれが、なにを したか。じゅんばんを よもう。',2:'ことばの つながりや、わけを さがそう。',3:'気持ちや理由を、文を手がかりに考えよう。',4:'段落の関係や気持ちの変化を読み取ろう。',5:'文章の要旨や表現の工夫を考えよう。',6:'資料を比べ、情報の根拠や限界を確かめよう。'};
const labels={'順序':'じゅんばんを読む','根拠':'手がかりを見つける','行動':'人の行動を読む','指示語':'「これ」が何かを見つける','接続語':'文のつながりを読む','理由':'理由を見つける','条件':'きまりを読み取る','中心文':'大事な文を見つける','心情':'気持ちを読み取る','構成':'文章の組み立てを読む','事実と意見':'事実・意見・推測を分ける','要旨':'筆者の伝えたいことを読む','表現':'表現の効果を考える','資料比較':'資料を比べる','複数解釈':'いろいろな読み方を考える','語彙':'言葉の意味を文から考える'};
const functions=[{id:'story',label:'物語を味わう',desc:'人物の行動・気持ち・描写から考える',icon:'物'},{id:'info',label:'情報を読み取る',desc:'説明・お知らせ・順序・条件を確かめる',icon:'読'},{id:'claim',label:'考えと根拠を比べる',desc:'主張・理由・要旨を吟味する',icon:'根'},{id:'verify',label:'資料の信頼性を確かめる',desc:'事実と推測、複数資料の範囲を見分ける',icon:'比'}];
function fn(p,q){if(p.genre==='物語')return 'story';if(p.genre==='複数資料'||p.course==='transfer'||q.skill==='事実と意見')return 'verify';if(['要旨','理由','中心文','構成'].includes(q.skill)&&p.grade>=3)return 'claim';return 'info';}
const tags={story:'心情・表現の理解と自分の考え',info:'目的に応じた情報の理解',claim:'主張の構築と吟味',verify:'情報の妥当性・信頼性の吟味'};
/* Explicit editorial overrides keyed by stable question ID, not content order. */
const checkedRefs={'S13-T19-Q1':'C(1)ウ','S13-T19-Q2':'C(1)ウ','S13-T16-Q3':'C(1)ア','S13-T27-Q1':'C(1)ウ','S13-T27-Q2':'C(1)ウ','S13-T29-Q1':'C(1)ウ','S13-T29-Q4':'C(1)ウ','S13-T35-Q3':'C(1)ア・ウ（関連）','S13-T36-Q1':'C(1)ア・ウ（関連）','S13-T36-Q2':'C(1)ア','S13-T37-Q2':'C(1)ア・ウ（関連）','S13-T38-Q3':'C(1)ア・ウ（関連）'};
const byId={};for(const [i,p] of (g.PASSAGES||[]).entries()){for(const [j,q] of p.questions.entries()){let a=Array.from(codes[i]||'')[j]||'ウ';if(p.id==='S13-T01')a='イ';if(p.id==='S13-T02'&&j===2)a='ア';if(p.id==='S13-T03')a='イ';if(p.id==='S13-T07'&&j===1)a='イ';if(p.id==='S13-T04'&&j===0)a='ウ';const f=fn(p,q);byId[q.id]={current:{source:current.id,band:p.grade<=2?'1・2':p.grade<=4?'3・4':'5・6',ref:checkedRefs[q.id]||q.currentRef||'C(1)'+a,scope:'対応案・部分練習（第三者レビュー前）'},next:{source:next.id,functionId:f,theme:tags[f],status:'方向性の先取り・未告示'},transfer:p.grade<=2?'読んで分かったことを家の人に話す。':p.grade<=4?'本文の言葉を引用して、理由を自分の言葉で説明する。':'結論・根拠・情報の限界を自分の言葉で説明する。'};}}
g.Curriculum={current,next,units,goals,labels,functions,byId,fn};
})(globalThis);
