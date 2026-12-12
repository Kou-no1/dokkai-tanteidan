/* Daily mysteries, based on existing authored passages. Page-session only. */
(function(g){'use strict';
const cases=[
 {id:'CF01',source:'S13-T01',title:'あかい かさの あしあと',mission:'みおの こうどうを じゅんばんに たどろう。'},
 {id:'CF02',source:'S13-T03',title:'はちの いどうを しらべよう',mission:'ゆうたちの こうどうと わけを たしかめよう。'},
 {id:'CF03',source:'S13-T47',title:'発見ノートの変化',mission:'見つけたことと、人物の気持ちや行動の変化を調べよう。'},
 {id:'CF04',source:'S13-T52',title:'案内図の工夫を調べよ',mission:'説明文から工夫とその理由を読み取ろう。'},
 {id:'CF05',source:'S13-T09',title:'図書委員の二つの提案',mission:'二つの提案と筆者の考えを比べよう。'},
 {id:'CF06',source:'S13-T11',title:'公園ベンチの調査報告',mission:'資料AとBから、分かることとまだ分からないことを調べよう。'},
 {id:'CF07',source:'S13-T02',title:'しおりの つくりかた',mission:'なにを つかい、どんな じゅんばんで つくるか しらべよう。'},
 {id:'CF08',source:'S13-T04',title:'ほんを かえす はこの なぞ',mission:'ほんを かりる ときと かえす ときの きまりを たしかめよう。'},
 {id:'CF09',source:'S13-T50',title:'静かな図書室のひみつ',mission:'二つの工夫と、その工夫でできることを調べよう。'},
 {id:'CF10',source:'S13-T51',title:'音がそろった理由',mission:'ひろの考えと行動がどう変わったかを調べよう。'},
 {id:'CF11',source:'S13-T15',questionIds:['S13-T15-Q1','S13-T15-Q2','S13-T15-Q3'],title:'二つの地図のひみつ',mission:'地図を作り直したきっかけと、真琴の考えの変化を調べよう。'},
 {id:'CF12',source:'S13-T12',title:'写真一枚でどこまで分かる？',mission:'二つの資料を比べ、事実と推測を区別しよう。'},
 {"id":"CF13","source":"S13-T35","title":"AIのまとめを検証せよ","mission":"元のお知らせとAIのまとめの例を照合し、違いや根拠の不足を見つけよう。","hard":true,"questionIds":["S13-T35-Q1","S13-T35-Q2","S13-T35-Q3"]},
 {"id":"CF14","source":"S13-T36","title":"花壇の記録と三人の話","mission":"観察した事実、好みについての意見、未来の予想を区別しよう。","hard":true,"questionIds":["S13-T36-Q1","S13-T36-Q2","S13-T36-Q3"]},
 {"id":"CF15","source":"S13-T67","title":"広場の二つの計画","mission":"二人の筆者が重視することと、共通する考えを探ろう。","hard":true,"questionIds":["S13-T67-Q1","S13-T67-Q2","S13-T67-Q3"]},
 {"id":"CF16","source":"S13-T38","title":"大きく見えるグラフの謎","mission":"同じ数値のグラフを比べ、実際の差と目盛りを確認しよう。","hard":true,"questionIds":["S13-T38-Q1","S13-T38-Q2","S13-T38-Q3"]},
 {"id":"CF17","source":"S13-T58","title":"温度の記録を検証せよ","mission":"実験条件と表の数値を比べ、公平な比較ができる記録を見つけよう。","hard":true,"questionIds":["S13-T58-Q1","S13-T58-Q2","S13-T58-Q3"]},
 {"id":"CF18","source":"S13-T59","title":"見学に間に合う便を探せ","mission":"時刻表と徒歩時間、費用の条件を照合し、遅れの可能性も考えよう。","hard":true,"questionIds":["S13-T59-Q1","S13-T59-Q2","S13-T59-Q3"]}
];
function resolve(P,id){const c=cases.find(x=>x.id===id),p=c&&Array.isArray(P)&&P.find(x=>x.id===c.source);if(!p||!Array.isArray(p.questions)||!Array.isArray(p.segments)||p.paragraphs||(c.hard?!sourceGroups(p).length:!!p.sources))return null;const items=c.questionIds?c.questionIds.map(qid=>p.questions.find(q=>q.id===qid)):p.questions;if(items.length!==3||new Set(items.map(q=>q?.id)).size!==3||!items.every(q=>q?.mode==='objective'&&q.options?.length>=2&&Number.isInteger(q.correct)&&q.correct>=0&&q.correct<q.options.length&&Array.isArray(q.evidence)&&q.evidence.length&&q.evidence.every(set=>Array.isArray(set)&&set.length&&set.every(id=>p.segments.some(s=>s.id===id)))))return null;return {c,p,items};}
function sourceGroups(p){if(!Array.isArray(p?.sources)||p.sources.length<2||!Array.isArray(p.segments))return [];const ids=p.sources.flatMap(d=>Array.isArray(d.segmentIds)?d.segmentIds:[]);if(ids.length!==p.segments.length||new Set(ids).size!==ids.length||!ids.every(id=>p.segments.some(s=>s.id===id)))return [];if(new Set(p.sources.map(d=>d.id)).size!==p.sources.length||!p.sources.every(d=>typeof d.id==='string'&&/^d\d+$/.test(d.id)&&typeof d.title==='string'&&Array.isArray(d.segmentIds)&&d.segmentIds.length&&(d.kind==='text'||['table','bar','compare-bar'].includes(d.kind)&&Array.isArray(d.columns)&&Array.isArray(d.rows)&&d.rows.length===d.segmentIds.length&&d.rows.every(r=>Array.isArray(r)&&r.length===d.columns.length)&&(d.kind!=='compare-bar'||Array.isArray(d.scales)&&d.scales.length===2))))return [];return p.sources.map(d=>({...d,segments:d.segmentIds.map(id=>p.segments.find(s=>s.id===id))}));}
function catalog(P,grade='all'){if(grade!=='all'&&grade!=='hard'&&(!Number.isInteger(grade)||grade<1||grade>6))return [];return cases.map(c=>resolve(P,c.id)).filter(x=>x&&(grade==='all'||(grade==='hard'?x.c.hard:x.p.grade===grade))).sort((a,b)=>a.p.grade-b.p.grade||a.c.id.localeCompare(b.c.id));}
function start(P,id){const x=resolve(P,id);if(!x)return null;return {...x,index:0,phase:'evidence',selected:[],answer:null,results:[]};}
function edit(s,kind,value){if(!s||s.phase==='summary'||s.phase==='result')return s;if(kind==='clue'&&s.phase==='evidence'&&s.p.segments.some(x=>x.id===value))return {...s,selected:s.selected.includes(value)?s.selected.filter(x=>x!==value):[...s.selected,value]};if(kind==='next'&&s.phase==='evidence'&&s.selected.length)return {...s,phase:'choice'};if(kind==='answer'&&s.phase==='choice'&&Number.isInteger(value)&&value>=0&&value<s.items[s.index].options.length)return {...s,answer:value};if(kind==='back'&&s.phase==='choice')return {...s,phase:'evidence'};return s;}
function check(s,E){if(!s||s.phase!=='choice'||!s.selected.length||s.answer===null||!E?.result)return s;const q=s.items[s.index],r=E.result(q,s.selected,s.answer);return {...s,phase:'result',results:[...s.results,{qid:q.id,selected:[...s.selected],answer:s.answer,correct:r.answer,evidence:r.evidence}]};}
function advance(s){if(!s||s.phase!=='result')return s;if(s.index===s.items.length-1)return {...s,phase:'summary'};return {...s,index:s.index+1,phase:'evidence',selected:[],answer:null};}
const copyRow=r=>({...r,selected:r.selected.slice()});
function summary(s){if(!s||s.reviewBase||s.phase!=='summary'||s.results.length!==s.items.length)return null;return {id:s.c.id,total:s.results.length,answers:s.results.filter(r=>r.correct).length,exact:s.results.filter(r=>r.evidence==='exact').length,results:s.results.map(copyRow),reviews:(s.reviews||[]).map(copyRow)};}
function remember(history,s){const n=summary(s);if(!n)return history;return [...(Array.isArray(history)?history:[]).filter(x=>x.id!==n.id),n];}
function validRow(r,q,p){return !!r&&r.qid===q.id&&Number.isInteger(r.answer)&&r.answer>=0&&r.answer<q.options.length&&typeof r.correct==='boolean'&&['exact','extra','partial','missing'].includes(r.evidence)&&Array.isArray(r.selected)&&r.selected.length>0&&new Set(r.selected).size===r.selected.length&&r.selected.every(id=>p.segments.some(s=>s.id===id));}
function restore(P,report){const x=resolve(P,report?.id);if(!x||!Array.isArray(report.results)||report.results.length!==x.items.length||!x.items.every((q,i)=>validRow(report.results[i],q,x.p)))return null;const reviews=(Array.isArray(report.reviews)?report.reviews:[]).filter(r=>{const i=x.items.findIndex(q=>q.id===r?.qid);return i!==-1&&validRow(r,x.items[i],x.p)&&(!report.results[i].correct||report.results[i].evidence!=='exact');});return {...x,index:x.items.length-1,phase:'summary',selected:[],answer:null,results:report.results.map(copyRow),reviews:reviews.map(copyRow)};}
function reviewPlan(report){if(!Array.isArray(report?.results))return [];return report.results.flatMap((r,index)=>{if(r.correct&&r.evidence==='exact')return [];const latest=(Array.isArray(report.reviews)?report.reviews:[]).find(x=>x.qid===r.qid);return [{qid:r.qid,index,answerNeeded:!r.correct,evidenceNeeded:r.evidence!=='exact',latest:latest?copyRow(latest):null}];});}
function startReview(P,report,qid){const s=restore(P,report);if(!s||!reviewPlan(summary(s)).some(r=>r.qid===qid))return null;return {c:s.c,p:s.p,items:[s.items.find(x=>x.id===qid)],index:0,phase:'evidence',selected:[],answer:null,results:[],reviewBase:report};}
function rememberReview(history,s){if(!Array.isArray(history)||!s?.reviewBase||!['result','summary'].includes(s.phase)||s.items?.length!==1||s.results?.length!==1)return history;const i=history.findIndex(r=>r===s.reviewBase),q=s.items[0],r=s.results[0];if(i<0||!validRow(r,q,s.p)||!reviewPlan(history[i]).some(x=>x.qid===q.id))return history;const base=history[i],reviews=[...(base.reviews||[]).filter(x=>x.qid!==q.id),copyRow(r)];return history.map((x,j)=>j===i?{...x,reviews}:x);}
const boardDefs=[
 {
  "id": "CF01",
  "type": "sequence",
  "prompt": "みおが したことを じゅんばんに ならべよう。",
  "roles": [
   "はじめに",
   "つぎに",
   "さいごに"
  ],
  "expected": [
   "s1",
   "s3",
   "s4"
  ],
  "explanation": "あめが やんだ あとで かさを とじ、がっこうで かさを おいたね。"
 },
 {
  "id": "CF02",
  "type": "relation",
  "prompt": "はちを はこぶ まえの ようすと、かんがえ、こうどうを つなごう。",
  "roles": [
   "はじめの はちの ばしょ",
   "ゆうの かんがえ",
   "二人が したこと"
  ],
  "expected": [
   "s2",
   "s3",
   "s4"
  ],
  "explanation": "日が あたる ところに おこうと かんがえ、まどの そばに はこんだね。"
 },
 {
  "id": "CF03",
  "type": "relation",
  "prompt": "あきの発見と、その後の観察の変化をつなごう。",
  "roles": [
   "友だちの言葉",
   "新しい発見",
   "観察の変化"
  ],
  "expected": [
   "s2",
   "s3",
   "s4"
  ],
  "explanation": "友だちの言葉をきっかけに葉の裏を見て、次の日からいろいろな向きで観察するようになった。"
 },
 {
  "id": "CF04",
  "type": "relation",
  "prompt": "具体的な困りごと・対策・筆者のまとめをつなごう。",
  "roles": [
   "学校での困りごと",
   "行った工夫",
   "筆者のまとめ"
  ],
  "expected": [
   "s2",
   "s3",
   "s4"
  ],
  "explanation": "情報をすべてなくすのでなく、必要な情報を見つけやすく整理する工夫が大切だと述べている。"
 },
 {
  "id": "CF05",
  "type": "compare",
  "prompt": "二つの案と、それぞれの限界を踏まえた筆者の考えを整理しよう。",
  "roles": [
   "一つ目の案",
   "二つ目の案",
   "二つの案の限界",
   "筆者の考え"
  ],
  "expected": [
   "s2",
   "s3",
   "s4",
   "s5"
  ],
  "explanation": "利用する人の目的が異なるので、筆者は二つの案を組み合わせることを提案している。"
 },
 {
  "id": "CF06",
  "type": "compare",
  "prompt": "調査結果と、調査の限界、次の計画を整理しよう。",
  "roles": [
   "アンケート結果",
   "調べた人の範囲",
   "これからの計画"
  ],
  "expected": [
   "s3",
   "s4",
   "s5"
  ],
  "explanation": "午前中の50人の回答だけでは全利用者の希望は分からない。午後の利用者にも聞く計画だ。"
 },
 {
  "id": "CF07",
  "type": "sequence",
  "prompt": "しおりを つくって つかう じゅんばんに ならべよう。",
  "roles": [
   "まず",
   "つぎに",
   "さいごに"
  ],
  "expected": [
   "s2",
   "s3",
   "s4"
  ],
  "explanation": "かみを きって、えを かいてから、ほんに はさむんだね。"
 },
 {
  "id": "CF08",
  "type": "compare",
  "prompt": "ほんを かりる ときと かえす ときの きまりを わけよう。",
  "roles": [
   "かりる とき",
   "かえす ときの いつもの やりかた",
   "先生が いない ときに かえす"
  ],
  "expected": [
   "s2",
   "s3",
   "s4"
  ],
  "explanation": "かえす はこは 先生が いない ときに つかう。かりる ときには つかわないよ。"
 },
 {
  "id": "CF09",
  "type": "relation",
  "prompt": "図書室の困りごとと、二つの工夫、まとめを整理しよう。",
  "roles": [
   "困りごと",
   "道具の工夫",
   "使い方の工夫",
   "筆者のまとめ"
  ],
  "expected": [
   "s1",
   "s2",
   "s3",
   "s4"
  ],
  "explanation": "布を付ける工夫と、いすを持ち上げる使い方の工夫を両方考えることが大切だ。"
 },
 {
  "id": "CF10",
  "type": "relation",
  "prompt": "ひろの考えが変わるまでの手がかりをつなごう。",
  "roles": [
   "友だちの助言",
   "試したことと結果",
   "ひろの気づき"
  ],
  "expected": [
   "s2",
   "s3",
   "s4"
  ],
  "explanation": "合図を見て演奏すると音がそろった経験から、みんなの音を聞く練習も大切だと気づいた。"
 },
 {
  "id": "CF11",
  "type": "relation",
  "prompt": "地図の困りごと、解決のきっかけ、工夫、次への考えをつなごう。",
  "roles": [
   "使う人の困りごと",
   "解決のきっかけ",
   "地図の工夫",
   "次の展示への考え"
  ],
  "expected": [
   "s2",
   "s3",
   "s4",
   "s7"
  ],
  "explanation": "使う人の反応から地図を改善し、次は作り始めから使う人に見てもらおうと考えた。"
 },
 {
  "id": "CF12",
  "type": "compare",
  "prompt": "観察した事実と、記録の限界、紹介文とその根拠を区別しよう。",
  "roles": [
   "観察した事実",
   "記録からは分からないこと",
   "紹介文の推測",
   "紹介文が使った情報"
  ],
  "expected": [
   "s1",
   "s2",
   "s3",
   "s4"
  ],
  "explanation": "一枚の写真から午前8時の様子は分かるが、毎日世話をしたことや始めた時刻までは確認できない。"
 },
 {"id":"CF13","type":"compare","prompt":"元のお知らせとAIのまとめを比べよう。","roles":["元のお知らせの日程","AIのまとめの日程","人気についての記録の有無","AIの人気についての主張"],"expected":["s1","s4","s3","s6"],"explanation":"月曜と水曜の読み聞かせを毎日と書くのは誤り。人気はまだ調べていないので、全員に人気があるとは言えない。"},
 {"id":"CF14","type":"compare","prompt":"観察記録と三人の話を分類しよう。","roles":["水曜日の観察記録","記録と一致する発言","好みについての意見","未来についての推測"],"expected":["s2","s4","s5","s6"],"explanation":"水曜日の12本は記録と一致する。赤い花がすてきというのは意見、金曜日に全部開くというのは推測だ。"},
 {"id":"CF15","type":"compare","prompt":"二人の優先事項と結びの考えを整理しよう。","roles":["文章Aの冒頭の優先事項","文章Bの冒頭の優先事項","文章Aの結び","文章Bの結び"],"expected":["s1","s5","s4","s8"],"explanation":"二人は最初に重視することが異なるが、双方が選べる広場と利用後の見直しを大切にしている。"},
 {"id":"CF16","type":"compare","prompt":"二つの値、目盛りを見る助言、変化の原因の限界を区別しよう。","roles":["第1週の表の行","第2週の表の行","目盛りと数値への助言","原因についての記録の限界"],"expected":["s3","s4","s6","s2"],"explanation":"82％と86％の差は4ポイント。グラフの始点によって見え方は変わるが、変化の原因は分からない。"},
 {"id":"CF17","type":"compare","prompt":"実験の条件、同じ材料の二つの記録、結論の限界を整理しよう。","roles":["公平に比べる条件","布を巻いた60℃開始の記録","布を巻いた65℃開始の記録","先生による比較と結論の注意"],"expected":["s2","s5","s6","s9"],"explanation":"CとDは同じ布でも開始時の温度が違う。条件をそろえたA・B・Cを比べ、一回の記録からすべての条件に一般化しない。"},
 {"id":"CF18","type":"compare","prompt":"時刻と運賃の条件、B便の記録、現実の遅れへの備えをつなごう。","roles":["受付と徒歩時間の条件","乗車時刻と運賃の条件","B便の時刻表の行","予定と実際の遅れを分ける助言"],"expected":["s1","s2","s4","s8"],"explanation":"B便は9時20分到着、徒歩10分で9時30分、運賃420円。予定上は条件を満たすが遅れない保証はない。"}
];

// Evidence boards are independent, temporary exercises with exact source quotations.
function boardResolve(P,id){const x=resolve(P,id),d=boardDefs.find(b=>b.id===id);if(!x||!d||d.roles.length!==d.expected.length||new Set(d.expected).size!==d.expected.length||!d.expected.every(k=>x.p.segments.some(s=>s.id===k)))return null;const all=x.p.segments.map(s=>({id:s.id,text:s.text}));const cards=[...all.slice(1).reverse(),all[0]];return {c:x.c,p:x.p,d,cards};}
function boardStart(P,id){const b=boardResolve(P,id);return b?{...b,slots:b.d.roles.map(()=>null),active:0,checked:false}:null;}
function boardEdit(s,kind,value){if(!s||s.checked)return s;const len=s.slots.length;if(kind==='slot'&&Number.isInteger(value)&&value>=0&&value<len)return value===s.active?s:{...s,active:value};if(kind==='clear'&&Number.isInteger(value)&&value>=0&&value<len&&s.slots[value]!==null){const slots=s.slots.slice();slots[value]=null;return {...s,slots,active:value};}if(kind==='card'&&s.cards.some(c=>c.id===value)){const slots=s.slots.slice(),old=slots.indexOf(value),active=s.active;if(old===active)return s;const replaced=slots[active];if(old!==-1)slots[old]=replaced;slots[active]=value;const empty=slots.indexOf(null);return {...s,slots,active:empty===-1?active:empty};}return s;}
function boardCheck(s){return s&&!s.checked&&s.slots.every(Boolean)&&new Set(s.slots).size===s.slots.length?{...s,checked:true}:s;}
function boardResult(s){if(!s?.checked)return null;const rows=s.d.roles.map((role,i)=>({role,selected:s.slots[i],expected:s.d.expected[i],match:s.slots[i]===s.d.expected[i]}));return {rows,matched:rows.filter(r=>r.match).length,total:rows.length};}
// Independent writing practice. No automatic content scoring or persistent storage.
const writingOutlines={'S13-T35-Q4':['元のお知らせの日程・申し込み','火曜日の予定','人気について分かることと限界'],'S13-T36-Q4':['観察記録の変化','意見と推測の区別','次に確かめること'],'S13-T38-Q4':['数値と差','目盛りと見え方','原因についての限界']};
const writingCount=t=>Array.from(String(t??'').replace(/\s/gu,'')).length;
function writingTasks(P,id){const x=resolve(P,id);if(!x?.c.hard)return [];return x.p.questions.filter(q=>q.mode==='writing'&&q.rubric&&Number.isInteger(q.rubric.min)&&Number.isInteger(q.rubric.max)&&q.rubric.min>0&&q.rubric.max>=q.rubric.min&&typeof q.rubric.sample==='string'&&Array.isArray(q.rubric.criteria)&&q.rubric.criteria.length>0&&Array.isArray(q.evidence)&&q.evidence.length>0&&q.evidence.every(set=>Array.isArray(set)&&set.length&&set.every(id=>x.p.segments.some(s=>s.id===id)))).map(q=>({c:x.c,p:x.p,q,outline:q.outlinePrompts||writingOutlines[q.id]||['結論','根拠','理由・注意点']}));}
function writingStart(P,id,qid){const w=writingTasks(P,id).find(x=>x.q.id===qid);return w?{...w,phase:'draft',selected:[],notes:w.outline.map(()=>''),draft:'',first:null,latest:null,checks:[],round:0}:null;}
function writingEdit(s,kind,value,index){if(!s)return s;if(s.phase==='review'&&kind==='criterion'&&Number.isInteger(value)&&value>=0&&value<s.q.rubric.criteria.length)return {...s,checks:s.checks.includes(value)?s.checks.filter(i=>i!==value):[...s.checks,value]};if(s.phase!=='draft')return s;if(kind==='clue'&&s.p.segments.some(x=>x.id===value))return {...s,selected:s.selected.includes(value)?s.selected.filter(x=>x!==value):[...s.selected,value]};if(kind==='draft'&&typeof value==='string')return {...s,draft:value.slice(0,1000)};if(kind==='note'&&Number.isInteger(index)&&index>=0&&index<s.notes.length&&typeof value==='string'){const notes=s.notes.slice();notes[index]=value.slice(0,120);return {...s,notes};}return s;}
function writingReady(s){return !!s&&s.phase==='draft'&&s.selected.length>0&&writingCount(s.draft)>0;}
function writingSubmit(s,E){if(!writingReady(s)||!E?.result)return s;const count=writingCount(s.draft),snapshot={draft:s.draft,notes:s.notes.slice(),selected:s.selected.slice(),count,within:count>=s.q.rubric.min&&count<=s.q.rubric.max,evidence:E.result(s.q,s.selected,null).evidence};return {...s,phase:'review',first:s.first||snapshot,latest:snapshot,checks:[],round:s.round+1};}
function writingRevise(s){return s?.phase==='review'?{...s,phase:'draft',checks:[]}:s;}
function writingResult(s){if(s?.phase!=='review'||!s.latest)return null;return {first:s.first,latest:s.latest,round:s.round,checks:s.checks.slice(),sample:s.q.rubric.sample,criteria:s.q.rubric.criteria.slice()};}
const api={cases,resolve,catalog,sourceGroups,start,edit,check,advance,summary,remember,restore,reviewPlan,startReview,rememberReview,boardResolve,boardStart,boardEdit,boardCheck,boardResult,writingTasks,writingStart,writingEdit,writingReady,writingSubmit,writingRevise,writingResult,writingCount};if(typeof module==='object'&&module.exports)module.exports=api;g.DokkaiCaseFiles=api;
})(globalThis);
