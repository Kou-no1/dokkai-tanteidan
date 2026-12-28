/* Daily mysteries, based on existing authored passages. */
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
 {"id":"CF18","source":"S13-T59","title":"見学に間に合う便を探せ","mission":"時刻表と徒歩時間、費用の条件を照合し、遅れの可能性も考えよう。","hard":true,"questionIds":["S13-T59-Q1","S13-T59-Q2","S13-T59-Q3"]},
 {"id":"CF19","source":"S13-T78","title":"「この」の なぞ","mission":"「この」が さす ものを さがそう。"}
];
function resolve(P,id){const c=cases.find(x=>x.id===id),p=c&&Array.isArray(P)&&P.find(x=>x.id===c.source);if(!p||!Array.isArray(p.questions)||!Array.isArray(p.segments)||p.paragraphs||(c.hard?!sourceGroups(p).length:!!p.sources))return null;const items=c.questionIds?c.questionIds.map(qid=>p.questions.find(q=>q.id===qid)):p.questions;if(items.length!==3||new Set(items.map(q=>q?.id)).size!==3||!items.every(q=>q?.mode==='objective'&&q.options?.length>=2&&Number.isInteger(q.correct)&&q.correct>=0&&q.correct<q.options.length&&Array.isArray(q.evidence)&&q.evidence.length&&q.evidence.every(set=>Array.isArray(set)&&set.length&&set.every(id=>p.segments.some(s=>s.id===id)))))return null;return {c,p,items};}
function sourceGroups(p){if(!Array.isArray(p?.sources)||p.sources.length<2||!Array.isArray(p.segments))return [];const ids=p.sources.flatMap(d=>Array.isArray(d.segmentIds)?d.segmentIds:[]);if(ids.length!==p.segments.length||new Set(ids).size!==ids.length||!ids.every(id=>p.segments.some(s=>s.id===id)))return [];if(new Set(p.sources.map(d=>d.id)).size!==p.sources.length||!p.sources.every(d=>typeof d.id==='string'&&/^d\d+$/.test(d.id)&&typeof d.title==='string'&&Array.isArray(d.segmentIds)&&d.segmentIds.length&&(d.kind==='text'||['table','bar','compare-bar'].includes(d.kind)&&Array.isArray(d.columns)&&Array.isArray(d.rows)&&d.rows.length===d.segmentIds.length&&d.rows.every(r=>Array.isArray(r)&&r.length===d.columns.length)&&(d.kind!=='compare-bar'||Array.isArray(d.scales)&&d.scales.length===2))))return [];return p.sources.map(d=>({...d,segments:d.segmentIds.map(id=>p.segments.find(s=>s.id===id))}));}
// v3: children choose by play words, not grades. 見習い=小1・2, 一人前=小3・4, 名人=小5・6 and the hard cases.
const bands=[{id:'novice',label:'見習い',low:'みならい',grades:[1,2]},{id:'regular',label:'一人前',low:'いちにんまえ',grades:[3,4]},{id:'master',label:'名人',low:'めいじん',grades:[5,6]}];
function bandOf(x){if(!x?.p)return null;if(x.c?.hard)return 'master';return bands.find(b=>b.grades.includes(x.p.grade))?.id||null;}
function gradeBand(grade){return bands.find(b=>b.grades.includes(grade))?.id||'novice';}
function catalog(P,grade='all'){const band=bands.find(b=>b.id===grade);if(!band&&grade!=='all'&&grade!=='hard'&&(!Number.isInteger(grade)||grade<1||grade>6))return [];return cases.map(c=>resolve(P,c.id)).filter(x=>x&&(grade==='all'||(band?bandOf(x)===band.id:grade==='hard'?x.c.hard:x.p.grade===grade))).sort((a,b)=>a.p.grade-b.p.grade||a.c.id.localeCompare(b.c.id));}
// 「今日の事件」: the same case for the whole local day, rotating through the band in catalog order.
function dayNumber(date){const d=date instanceof Date&&Number.isFinite(date.getTime())?date:new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000);}
// 「今日の事件」 opens on the top screen, which must show the stage without scrolling: cases built on tables/graphs (sources) stay in the 名人 list instead.
function deskReady(x){return !!x&&!x.p.sources;}
function today(P,band='novice',date=new Date()){const all=catalog(P,bands.some(b=>b.id===band)?band:'novice'),ready=all.filter(deskReady),list=ready.length?ready:all;if(!list.length)return null;return list[((dayNumber(date)%list.length)+list.length)%list.length].c.id;}
// First case for a child without saved records is CF01; their second is CF08 and third is CF19.
const FIRST_CASE='CF01',SECOND_CASE='CF08',THIRD_CASE='CF19';
function nextCase(P,currentId,solved=[],firstTimer=false){const done=new Set((Array.isArray(solved)?solved:[]).map(r=>typeof r==='string'?r:r?.id));if(firstTimer&&currentId===FIRST_CASE&&!done.has(SECOND_CASE)&&resolve(P,SECOND_CASE))return SECOND_CASE;
 if(firstTimer&&currentId===SECOND_CASE&&done.has(FIRST_CASE)&&!done.has(THIRD_CASE)&&resolve(P,THIRD_CASE))return THIRD_CASE;
 const cur=resolve(P,currentId),list=catalog(P,bandOf(cur)||'novice');if(!list.length)return null;const i=Math.max(0,list.findIndex(x=>x.c.id===currentId));for(let k=1;k<=list.length;k++){const x=list[(i+k)%list.length];if(x.c.id!==currentId&&!done.has(x.c.id))return x.c.id;}return list[(i+1)%list.length].c.id;}
function start(P,id){const x=resolve(P,id);if(!x)return null;return {...x,index:0,phase:'evidence',selected:[],answer:null,results:[]};}
function edit(s,kind,value){if(!s||s.phase==='summary'||s.phase==='result')return s;if(kind==='clue'&&s.phase==='evidence'&&s.p.segments.some(x=>x.id===value))return {...s,selected:s.selected.includes(value)?s.selected.filter(x=>x!==value):[...s.selected,value]};if(kind==='next'&&s.phase==='evidence'&&s.selected.length&&(!rechecking(s)||s.recheck.answerNeeded))return {...s,phase:'choice'};if(kind==='answer'&&s.phase==='choice'&&Number.isInteger(value)&&value>=0&&value<s.items[s.index].options.length)return {...s,answer:value};if(kind==='back'&&s.phase==='choice'&&(!rechecking(s)||s.recheck.evidenceNeeded))return {...s,phase:'evidence'};return s;}
function check(s,E){if(!s||s.phase!=='choice'||!s.selected.length||s.answer===null||!E?.result)return s;const q=s.items[s.index],r=E.result(q,s.selected,s.answer);return {...s,phase:'result',results:[...s.results,{qid:q.id,selected:[...s.selected],answer:s.answer,correct:r.answer,evidence:r.evidence}]};}
// Reinvestigation never overwrites or appends another initial result.
const rechecking=s=>!!s?.recheck&&s.recheck.step<3;
const resultRow=s=>s?.recheck?.step===3?s.recheck.last:s?.results.at(-1);
function retryChanged(s){const r=s?.recheck?.last;return !!r&&(s.answer!==r.answer||s.selected.length!==r.selected.length||s.selected.some(id=>!r.selected.includes(id)));}
function retryReady(s){return rechecking(s)&&s.selected.length>0&&s.answer!==null&&retryChanged(s)&&(s.phase==='choice'||(s.phase==='evidence'&&!s.recheck.answerNeeded));}
function retryRow(s,E){const q=s.items[s.index],r=E.result(q,s.selected,s.answer);return {qid:q.id,selected:[...s.selected],answer:s.answer,correct:r.answer,evidence:r.evidence};}
function retryStart(s,row,step){const evidenceNeeded=row.evidence!=='exact',answerNeeded=!row.correct;return {...s,phase:evidenceNeeded?'evidence':'choice',recheck:{step,last:row,evidenceNeeded,answerNeeded,solved:false}};}
function retryFinish(s,row,solved){return {...s,phase:'result',recheck:{...s.recheck,step:3,last:row,solved},...(solved?{selfCorrected:[...(s.selfCorrected||[]),row.qid]}:{})};}
function submit(s,E){if(!rechecking(s)){const next=check(s,E);if(next===s)return s;const row=resultRow(next);return row.correct&&row.evidence==='exact'?next:retryStart(next,row,1);}
 if(!retryReady(s))return s;const row=retryRow(s,E);if(row.correct&&row.evidence==='exact')return retryFinish(s,row,true);return s.recheck.step===1?retryStart(s,row,2):retryFinish(s,row,false);}
function showModel(s,E){return rechecking(s)?retryFinish(s,retryRow(s,E),false):s;}
// Reviewed against the unchanged question/evidence sets. These hints identify a location, passage part or give an answer operand.
const directHints=new Set(['S13-T01-Q2','S13-T01-Q3','S13-T03-Q1','S13-T03-Q3','S13-T47-Q1','S13-T47-Q2','S13-T52-Q2','S13-T52-Q3','S13-T11-Q1','S13-T02-Q2','S13-T02-Q3','S13-T04-Q1','S13-T50-Q2','S13-T50-Q3','S13-T51-Q3','S13-T15-Q3','S13-T12-Q3','S13-T67-Q1','S13-T67-Q2','S13-T67-Q3','S13-T38-Q1','S13-T78-Q2','S13-T78-Q3']);
function retryHint(s){if(!rechecking(s))return null;const low=s.p.grade<=2,r=s.recheck,ev=s.phase==='evidence',kind=ev?r.last.evidence:'answer';
 const action=r.step===1?(ev?(low?'てがかりを 見直そう':'手がかりを見直そう'):(low?'こたえを 見直そう':'答えを見直そう')):({extra:low?'その 文が なくても こたえられる？':'その文がなくても答えられる？',partial:low?'ほかにも 手がかりが ありそう':'ほかにも手がかりがありそう',missing:low?'といの ことばを 本文で さがそう':'問いの言葉を本文で探そう',answer:low?'手がかりの 文を もう一度 よもう':'手がかりの文をもう一度読もう'})[kind];
 const q=s.items[s.index];return {action,hint:r.step===2&&!directHints.has(q.id)?q.hint:''};}
function advance(s){if(!s||s.phase!=='result')return s;if(s.index===s.items.length-1)return {...s,phase:'summary'};return {...s,index:s.index+1,phase:'evidence',selected:[],answer:null,recheck:null};}
const copyRow=r=>({...r,selected:r.selected.slice()});
function summary(s){if(!s||s.reviewBase||s.phase!=='summary'||s.results.length!==s.items.length)return null;return {id:s.c.id,total:s.results.length,answers:s.results.filter(r=>r.correct).length,exact:s.results.filter(r=>r.evidence==='exact').length,results:s.results.map(copyRow),reviews:(s.reviews||[]).map(copyRow),...(s.selfCorrected?.length?{selfCorrected:[...s.selfCorrected]}:{})};}
function remember(history,s){const n=summary(s);if(!n)return history;return [...(Array.isArray(history)?history:[]).filter(x=>x.id!==n.id),n];}
function validRow(r,q,p){return !!r&&r.qid===q.id&&Number.isInteger(r.answer)&&r.answer>=0&&r.answer<q.options.length&&typeof r.correct==='boolean'&&['exact','extra','partial','missing'].includes(r.evidence)&&Array.isArray(r.selected)&&r.selected.length>0&&new Set(r.selected).size===r.selected.length&&r.selected.every(id=>p.segments.some(s=>s.id===id));}
function restore(P,report){const x=resolve(P,report?.id);if(!x||!Array.isArray(report.results)||report.results.length!==x.items.length||!x.items.every((q,i)=>validRow(report.results[i],q,x.p)))return null;const reviews=(Array.isArray(report.reviews)?report.reviews:[]).filter(r=>{const i=x.items.findIndex(q=>q.id===r?.qid);return i!==-1&&validRow(r,x.items[i],x.p)&&(!report.results[i].correct||report.results[i].evidence!=='exact');});return {...x,index:x.items.length-1,phase:'summary',selected:[],answer:null,results:report.results.map(copyRow),reviews:reviews.map(copyRow),...(Array.isArray(report.selfCorrected)?{selfCorrected:report.selfCorrected.filter(id=>report.results.some(r=>r.qid===id&&(!r.correct||r.evidence!=='exact')))}:{})};}
function reviewPlan(report){if(!Array.isArray(report?.results))return [];return report.results.flatMap((r,index)=>{if(r.correct&&r.evidence==='exact')return [];const latest=(Array.isArray(report.reviews)?report.reviews:[]).find(x=>x.qid===r.qid);return [{qid:r.qid,index,answerNeeded:!r.correct,evidenceNeeded:r.evidence!=='exact',latest:latest?copyRow(latest):null}];});}
function startReview(P,report,qid){const s=restore(P,report);if(!s||!reviewPlan(summary(s)).some(r=>r.qid===qid))return null;return {c:s.c,p:s.p,items:[s.items.find(x=>x.id===qid)],index:0,phase:'evidence',selected:[],answer:null,results:[],reviewBase:report};}
function rememberReview(history,s){if(!Array.isArray(history)||!s?.reviewBase||!['result','summary'].includes(s.phase)||s.items?.length!==1||s.results?.length!==1)return history;const i=history.findIndex(r=>r===s.reviewBase),q=s.items[0],r=s.results[0];if(i<0||!validRow(r,q,s.p)||!reviewPlan(history[i]).some(x=>x.qid===q.id))return history;const base=history[i],reviews=[...(base.reviews||[]).filter(x=>x.qid!==q.id),{...copyRow(r),...(s.recheck?.solved?{selfCorrected:true}:{})}];return history.map((x,j)=>j===i?{...x,reviews}:x);}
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
 {"id":"CF18","type":"compare","prompt":"時刻と運賃の条件、B便の記録、現実の遅れへの備えをつなごう。","roles":["受付と徒歩時間の条件","乗車時刻と運賃の条件","B便の時刻表の行","予定と実際の遅れを分ける助言"],"expected":["s1","s2","s4","s8"],"explanation":"B便は9時20分到着、徒歩10分で9時30分、運賃420円。予定上は条件を満たすが遅れない保証はない。"},
 {"id":"CF19","type":"compare","prompt":"おった 人と あそんだ 人を くらべよう。","roles":["ふねを おった 人","ふねを うかべた 人","ひこうきを おった 人","ひこうきを とばした 人"],"expected":["s1","s4","s2","s5"],"explanation":"ゆいの ふねを けんが うかべ、けんの ひこうきを ゆいが とばしたよ。"}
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
// Framing stories are fictional, separate from original source texts.
const storyDefs=[
 {
  "id": "ST01",
  "grade": "小1〜2",
  "title": "はじめての たんてい",
  "intro": "たんていじむしょから はじめての おてがみが とどいた。がっこうの ちいさな なぞを しらべて、みつけたことを つたえよう。",
  "ending": "三つの しらべものを おえたね。じゅんばんや きまりを、ことばから たしかめる たんていの だいいっぽだ！",
  "chapters": [
   {
    "caseId": "CF01",
    "title": "あさの しらべもの",
    "intro": "あさの できごとが かかれた ファイルを ひらこう。",
    "after": "ひとつめの ファイルを しらべおえたよ。つぎは ほんに つかう どうぐだ。"
   },
   {
    "caseId": "CF07",
    "title": "ほんの どうぐ",
    "intro": "どうぐの つかいかたが かいてある。じゅんばんを たしかめよう。",
    "after": "どうぐの ファイルを しらべたね。こんどは としょしつの おしらせだ。"
   },
   {
    "caseId": "CF08",
    "title": "としょしつの きまり",
    "intro": "としょしつの おしらせを よんで、きまりを しらべよう。",
    "after": "としょしつの しらべものも おわったよ。"
   }
  ]
 },
 {
  "id": "ST02",
  "grade": "小2〜3",
  "title": "発見ノートをつくろう",
  "intro": "学校の発見ノートに、友だちの行動や身近な工夫を集めることになった。三つの記録から、新しい発見を探そう。",
  "ending": "三つの記録を読み、行動の理由や工夫に目を向けたね。身近な場所にも、まだ発見がありそうだ。",
  "chapters": [
   {
    "caseId": "CF02",
    "title": "まどの そばの なぞ",
    "intro": "はちについての きろくが とどいたよ。なぜ そうしたのか しらべよう。",
    "after": "はちの きろくを しらべたね。つぎは はっけんノートだ。"
   },
   {
    "caseId": "CF03",
    "title": "校庭の記録",
    "intro": "発見ノートの持ち主に何があったのか、記録を読もう。",
    "after": "校庭のファイルを調べ終えた。次は静かな図書室の記録だ。"
   },
   {
    "caseId": "CF09",
    "title": "図書室の工夫",
    "intro": "図書室で行われた工夫について、文章から調べよう。",
    "after": "図書室の工夫も調査できた。"
   }
  ]
 },
 {
  "id": "ST03",
  "grade": "小4〜5",
  "title": "みんなに伝わる文化祭",
  "intro": "探偵団に、学校行事を支える読み取りの依頼が来た。案内と練習、展示の地図にまつわる記録を順に調べよう。",
  "ending": "三つの報告がそろった。人の行動の変化や伝え方の工夫を、文章のつながりから考える調査だった。",
  "chapters": [
   {
    "caseId": "CF04",
    "title": "案内図の調査",
    "intro": "初めて訪れる人の案内図を題材に、困りごとと工夫を調べる。",
    "after": "案内図の調査が終わった。音楽会の記録が届いた。"
   },
   {
    "caseId": "CF10",
    "title": "音楽会の記録",
    "intro": "音楽会に向けた練習の記録を調べ、人物の考えを読み取ろう。",
    "after": "音楽会の記録を調べ終えた。最後は展示会の地図だ。"
   },
   {
    "caseId": "CF11",
    "title": "二つの地図",
    "intro": "展示会で使う二つの地図について調査しよう。",
    "after": "展示会の地図の調査も終わった。"
   }
  ]
 },
 {
  "id": "ST04",
  "grade": "小5〜6",
  "title": "まちの調査委員会",
  "intro": "まちをもっと使いやすくするための調査資料が届いた。提案と調査結果、写真の記事を読んで、どこまで分かるかを考えよう。",
  "ending": "三つの調査を終えた。提案を比べ、資料から言えることとまだ分からないことを区別する視点を、次の調査にも生かそう。",
  "chapters": [
   {
    "caseId": "CF05",
    "title": "図書委員の提案",
    "intro": "図書室を使いやすくする案を読み比べよう。",
    "after": "提案の資料を調べ終えた。次は公園のアンケートだ。"
   },
   {
    "caseId": "CF06",
    "title": "公園のアンケート",
    "intro": "ベンチについて、調査資料と計画を照らし合わせよう。",
    "after": "公園の資料を調べ終えた。最後は写真についての記事だ。"
   },
   {
    "caseId": "CF12",
    "title": "写真と紹介文",
    "intro": "観察メモと紹介文を読み、確かめられる範囲を調べよう。",
    "after": "写真と紹介文の調査も終わった。"
   }
  ]
 },
 {
  "id": "ST05",
  "grade": "小5・発展",
  "title": "情報検証チーム",
  "intro": "探偵団に、情報を確かめる特別な依頼が来た。元のお知らせ、観察記録、二人の筆者の文章を比べて調べよう。",
  "ending": "三つの検証を終えた。元の資料に戻り、事実・意見・推測・主張を分けて考える力を、日常でも使ってみよう。",
  "chapters": [
   {
    "caseId": "CF13",
    "title": "お知らせの検証",
    "intro": "元のお知らせと作問者が作ったAI回答例を照合する依頼だ。",
    "after": "お知らせの検証が終わった。次は花壇の記録だ。"
   },
   {
    "caseId": "CF14",
    "title": "観察記録の検証",
    "intro": "花壇の観察記録と三人の話を読み比べよう。",
    "after": "花壇の記録を調べ終えた。二人の筆者の提案が届いた。"
   },
   {
    "caseId": "CF15",
    "title": "二人の提案",
    "intro": "広場を使う人について、二つの文章を読み比べよう。",
    "after": "二つの文章の調査も終わった。"
   }
  ]
 },
 {
  "id": "ST06",
  "grade": "小6・発展",
  "title": "データ捜査本部",
  "intro": "数字の記録を読み解く三つの依頼が届いた。グラフ、実験の表、時刻表のそれぞれを、条件と一緒に調べよう。",
  "ending": "三つのデータ調査がそろった。数値を読むだけでなく、条件や限界を確かめることも大切な調査の方法だ。",
  "chapters": [
   {
    "caseId": "CF16",
    "title": "グラフの検証",
    "intro": "同じ数値を使った二つのグラフを比べる依頼だ。",
    "after": "グラフの調査が終わった。次は理科の実験記録だ。"
   },
   {
    "caseId": "CF17",
    "title": "実験の記録",
    "intro": "条件と温度の記録を見比べて、公平な調査を考えよう。",
    "after": "実験記録の調査が終わった。最後は見学の時刻表だ。"
   },
   {
    "caseId": "CF18",
    "title": "見学の計画",
    "intro": "条件と時刻表を照らし合わせ、見学計画を調べよう。",
    "after": "見学計画の調査も終わった。"
   }
  ]
 }
];
function storyCatalog(P,history=[]){const records=Array.isArray(history)?history:[];return storyDefs.flatMap(d=>{const entries=d.chapters.map(ch=>resolve(P,ch.caseId));if(entries.some(x=>!x))return [];const raw=records.find(r=>r?.id===d.id)?.completed,completed=new Set(Array.isArray(raw)?raw:[]);const chapters=d.chapters.map((ch,i)=>({...ch,c:entries[i].c,p:entries[i].p,done:completed.has(ch.caseId)}));return [{...d,chapters,done:chapters.filter(x=>x.done).length,total:chapters.length,next:chapters.find(x=>!x.done)?.caseId||null}];});}
function storyRemember(P,history,id,s){const old=Array.isArray(history)?history:[],route=storyCatalog(P,old).find(x=>x.id===id),report=summary(s);if(!route||!report||!route.chapters.some(ch=>ch.caseId===report.id)||!restore(P,report)||route.chapters.some(ch=>ch.caseId===report.id&&ch.done))return old;const completed=route.chapters.filter(ch=>ch.done||ch.caseId===report.id).map(ch=>ch.caseId);return [...old.filter(r=>r?.id!==id),{id,completed}];}
// Office counters distinguish a completed case report from a story-specific chapter.
function office(P,history=[],storyHistory=[]){const all=catalog(P),routes=storyCatalog(P,storyHistory),reports=Array.isArray(history)?history:[],completed=new Set(reports.filter(r=>restore(P,r)).map(r=>r.id));const pending=routes.find(r=>r.done>0&&r.done<r.total);return {cases:all.length,investigated:completed.size,stories:routes.length,chapters:routes.reduce((n,r)=>n+r.total,0),chaptersDone:routes.reduce((n,r)=>n+r.done,0),storiesDone:routes.filter(r=>r.done===r.total).length,boards:all.filter(x=>boardResolve(P,x.c.id)).length,writing:all.reduce((n,x)=>n+writingTasks(P,x.c.id).length,0),continueRoute:pending?{id:pending.id,title:pending.title,done:pending.done,total:pending.total}:null};}
function storyReturn(P,history,id,caseId){const r=storyCatalog(P,history).find(x=>x.id===id);return r?.chapters.some(ch=>ch.caseId===caseId&&ch.done)?r.id:null;}
// A draft with work not yet checked should not disappear on accidental navigation.
function writingDirty(s){if(s?.phase!=='draft')return false;const last=s.latest;if(!last)return writingCount(s.draft)>0||s.notes.some(n=>writingCount(n)>0)||s.selected.length>0;return s.draft!==last.draft||s.notes.some((n,i)=>n!==last.notes[i])||s.selected.length!==last.selected.length||s.selected.some(id=>!last.selected.includes(id));}
// The original connecting text assumes chronological chapter order. Free selection needs a neutral transition.
function storyAfter(route,caseId){const i=route?.chapters?.findIndex(c=>c.caseId===caseId)??-1;if(i<0||!route.chapters[i].done)return '';const ch=route.chapters[i],following=route.chapters[i+1];if((following&&route.next===following.caseId)||(!following&&!route.next))return ch.after;return route.id==='ST01'?'この ファイルを しらべおえたよ。':'この章の調査を終えたよ。';}
// Cover illustrations are decorative, not a source of evidence. Only reviewed, explicitly registered local files render.
const artworkPlan=[
 {
  "id": "CF01",
  "subject": "赤い傘",
  "brief": "雨の朝、玄関脇に閉じた赤い傘。学校へ出る前の静かな雰囲気。",
  "avoid": "登校後の傘の場所や、途中で雨がやむ場面を描かない。"
 },
 {
  "id": "CF02",
  "subject": "教室の植木鉢",
  "brief": "小さな植木鉢とじょうろ、柔らかな教室の光。植物の鉢であり蜂ではない。",
  "avoid": "移動先や移動の理由を示さない。"
 },
 {
  "id": "CF03",
  "subject": "発見ノート",
  "brief": "校庭の木の下、閉じかけた観察ノートと色の異なる葉。",
  "avoid": "葉の表裏の発見や調べた結果を示さない。"
 },
 {
  "id": "CF04",
  "subject": "校内の案内図",
  "brief": "学校の廊下と、文字の読めない距離にある案内板。",
  "avoid": "改善後の案内図や具体的な経路を示さない。"
 },
 {
  "id": "CF05",
  "subject": "図書委員会",
  "brief": "本棚のある図書室の机、ノートと鉛筆、数冊の本。",
  "avoid": "二つの案の内容・優劣を描かない。"
 },
 {
  "id": "CF06",
  "subject": "公園のベンチ",
  "brief": "緑のある公園の入口から眺めた広場と小道。",
  "avoid": "ベンチの追加場所、アンケート数値や多数派を描かない。"
 },
 {
  "id": "CF07",
  "subject": "色のしおり",
  "brief": "色紙、色鉛筆と閉じた本のある作業机。",
  "avoid": "完成品や手順を順に示さない。"
 },
 {
  "id": "CF08",
  "subject": "図書室のお知らせ",
  "brief": "図書室の入口、返却や貸出の区別が分からない距離にある掲示板、本。",
  "avoid": "返却箱の使用条件や貸出冊数を示さない。"
 },
 {
  "id": "CF09",
  "subject": "静かな図書室",
  "brief": "静かな図書室の閲覧机と椅子、本棚。",
  "avoid": "音を減らす具体策を描かない。"
 },
 {
  "id": "CF10",
  "subject": "音楽会の練習",
  "brief": "音楽室、楽譜台と楽器、練習前の小学生たち。",
  "avoid": "音がそろう理由や練習後の変化を描かない。"
 },
 {
  "id": "CF11",
  "subject": "展示会の地図",
  "brief": "美術作品を準備している展示会場、机の上の地図用紙は裏向き。",
  "avoid": "二つの地図の具体的な違いを描かない。"
 },
 {
  "id": "CF12",
  "subject": "写真と文章",
  "brief": "観察メモ帳と写真が裏返しで置かれた机、背景に校庭。",
  "avoid": "写真の中身、確認できる事実・推測を示さない。"
 },
 {
  "id": "CF13",
  "subject": "AIのまとめの検証",
  "brief": "タブレットと紙の資料を机に並べ、調査に取りかかる場面。画面内容は読めない。",
  "avoid": "AIの誤り、日程、数値、正しい情報を画像に描かない。"
 },
 {
  "id": "CF14",
  "subject": "花壇の観察記録",
  "brief": "チューリップの花壇を離れた位置から見た場面、閉じた観察ノート。",
  "avoid": "開花数、曜日、意見・推測の対応を示さない。"
 },
 {
  "id": "CF15",
  "subject": "広場の計画",
  "brief": "学校の広場を少し離れて見渡す中立的な構図。",
  "avoid": "運動や静かな活動のいずれかを優先する具体案を描かない。"
 },
 {
  "id": "CF16",
  "subject": "グラフの見え方",
  "brief": "机の上に裏向きのグラフ用紙と定規、探偵のルーペ。",
  "avoid": "棒の高さ、軸、目盛り、数値を一切描かない。"
 },
 {
  "id": "CF17",
  "subject": "温度の実験記録",
  "brief": "安全な理科室の机に空の同型容器、未使用の紙と布、閉じた記録帳。",
  "avoid": "加熱、熱湯、温度表示、実験結果、実験の手順を描かない。"
 },
 {
  "id": "CF18",
  "subject": "見学の時刻表",
  "brief": "バス停と停車中のバスを離れた視点で描く。",
  "avoid": "便名、時刻、運賃、経路、選択する便を示さない。"
 },
 {"id":"CF19","subject":"ことばの ちょうさ","brief":"教室の机に閉じた無地の手帳とルーペ。","avoid":"人物、紙、折り紙、舟、飛行機、水、作る人と遊ぶ人の対応を描かない。"}
];
const artworkReady={
 CF19:{approved:true,path:'case-cf19.webp',width:960,height:540,bytes:98094,source:'OpenAI ChatGPT Images (image_gen / モデル・内部版非開示) 2026-12-17',rightsChecked:true,answerLeakChecked:true},
 CF01:{approved:true,path:'case-cf01.webp',width:960,height:540,bytes:151094,source:'OpenAI ChatGPT Images (image_gen / モデル・内部版非開示) 2026-12-17',rightsChecked:true,answerLeakChecked:true},
 CF02:{approved:true,path:'case-cf02.webp',width:960,height:540,bytes:101050,source:'OpenAI ChatGPT Images (image_gen / モデル・内部版非開示) 2026-12-17',rightsChecked:true,answerLeakChecked:true},
 CF03:{approved:true,path:'case-cf03.webp',width:960,height:540,bytes:139662,source:'OpenAI ChatGPT Images (image_gen / モデル・内部版非開示) 2026-12-17',rightsChecked:true,answerLeakChecked:true},
 CF04:{approved:true,path:'case-cf04.webp',width:960,height:540,bytes:137522,source:'OpenAI ChatGPT Images (image_gen / モデル・内部版非開示) 2026-12-17',rightsChecked:true,answerLeakChecked:true},
 CF05:{approved:true,path:'case-cf05.webp',width:960,height:540,bytes:151370,source:'OpenAI ChatGPT Images (image_gen / モデル・内部版非開示) 2026-12-17',rightsChecked:true,answerLeakChecked:true},
 CF06:{approved:true,path:'case-cf06.webp',width:960,height:540,bytes:104590,source:'OpenAI ChatGPT Images (image_gen / モデル・内部版非開示) 2026-12-17',rightsChecked:true,answerLeakChecked:true},
 CF07:{approved:true,path:'case-cf07.webp',width:960,height:540,bytes:149180,source:'OpenAI ChatGPT Images (image_gen / モデル・内部版非開示) 2026-12-17',rightsChecked:true,answerLeakChecked:true},
 CF08:{approved:true,path:'case-cf08.webp',width:960,height:540,bytes:106828,source:'OpenAI ChatGPT Images (image_gen / モデル・内部版非開示) 2026-12-17',rightsChecked:true,answerLeakChecked:true},
 CF09:{approved:true,path:'case-cf09.webp',width:960,height:540,bytes:149932,source:'OpenAI ChatGPT Images (image_gen / モデル・内部版非開示) 2026-12-17',rightsChecked:true,answerLeakChecked:true},
 CF10:{approved:true,path:'case-cf10.webp',width:960,height:540,bytes:135616,source:'OpenAI ChatGPT Images (image_gen / モデル・内部版非開示) 2026-12-17',rightsChecked:true,answerLeakChecked:true},
 CF11:{approved:true,path:'case-cf11.webp',width:960,height:540,bytes:158114,source:'OpenAI ChatGPT Images (image_gen / モデル・内部版非開示) 2026-12-17',rightsChecked:true,answerLeakChecked:true},
 CF12:{approved:true,path:'case-cf12.webp',width:960,height:540,bytes:119352,source:'OpenAI ChatGPT Images (image_gen / モデル・内部版非開示) 2026-12-17',rightsChecked:true,answerLeakChecked:true},
 CF13:{approved:true,path:'case-cf13.webp',width:960,height:540,bytes:130346,source:'OpenAI ChatGPT Images (image_gen / モデル・内部版非開示) 2026-12-17',rightsChecked:true,answerLeakChecked:true},
 CF14:{approved:true,path:'case-cf14.webp',width:960,height:540,bytes:73048,source:'OpenAI ChatGPT Images (image_gen / モデル・内部版非開示) 2026-12-17（PR #2 再制作）',rightsChecked:true,answerLeakChecked:true},
 CF15:{approved:true,path:'case-cf15.webp',width:960,height:540,bytes:154016,source:'OpenAI ChatGPT Images (image_gen / モデル・内部版非開示) 2026-12-17',rightsChecked:true,answerLeakChecked:true},
 CF16:{approved:true,path:'case-cf16.webp',width:960,height:540,bytes:145914,source:'OpenAI ChatGPT Images (image_gen / モデル・内部版非開示) 2026-12-17（PR #2 再制作）',rightsChecked:true,answerLeakChecked:true},
 CF17:{approved:true,path:'case-cf17.webp',width:960,height:540,bytes:135606,source:'OpenAI ChatGPT Images (image_gen / モデル・内部版非開示) 2026-12-17',rightsChecked:true,answerLeakChecked:true},
 CF18:{approved:true,path:'case-cf18.webp',width:960,height:540,bytes:137970,source:'OpenAI ChatGPT Images (image_gen / モデル・内部版非開示) 2026-12-17',rightsChecked:true,answerLeakChecked:true}
};
function artwork(id,registered=artworkReady){const plan=artworkPlan.find(p=>p.id===id);if(!plan)return null;const row=registered&&Object.hasOwn(registered,id)?registered[id]:null,expected='case-'+id.toLowerCase()+'.webp';const ready=!!row&&row.approved===true&&row.path===expected&&row.width===960&&row.height===540&&Number.isInteger(row.bytes)&&row.bytes>0&&row.bytes<=160000&&typeof row.source==='string'&&row.source.trim().length>0&&row.rightsChecked===true&&row.answerLeakChecked===true;return {...plan,path:expected,ready};}
// Fictional, fixed procedural guides: no answer-dependent feedback, AI, or personal data.
const cast=[
 {
  "id": "koto",
  "name": "コト",
  "role": "調査の案内役",
  "mark": "読",
  "intro": "問いを読み、何を調べるか一緒に確かめる案内役。",
  "lowRole": "よむ かかり",
  "design": "落ち着いたネイビーの短い上着、クリーム色のシャツ、丸い小さな眼鏡、手に閉じた手帳。明るく穏やかな子どもの探偵。"
 },
 {
  "id": "shirube",
  "name": "しるべ",
  "role": "根拠を探す係",
  "mark": "探",
  "intro": "本文や資料に戻り、手がかりを見つける方法を案内する。",
  "lowRole": "てがかり かかり",
  "design": "深い青緑のベスト、ゴールドの小さなルーペのペンダント、短い髪、穏やかな好奇心のある子どもの探偵。"
 },
 {
  "id": "tsuzuri",
  "name": "つづり",
  "role": "報告書をまとめる係",
  "mark": "記",
  "intro": "考えを整理し、自分の言葉で説明する方法を案内する。",
  "lowRole": "まとめる かかり",
  "design": "クリーム色のカーディガンにネイビーの襟、金色の細い鉛筆、閉じたノート、親しみやすい子どもの探偵。"
 }
];
// Optional, independently reviewed local portraits; never needed for learning.
const portraitReady={
 koto:{approved:true,path:'guide-koto.webp',width:480,height:480,bytes:44264,source:'OpenAI ChatGPT Images (image_gen / モデル・内部版非開示) 2026-12-17',rightsChecked:true,answerLeakChecked:true,designChecked:true},
 shirube:{approved:true,path:'guide-shirube.webp',width:480,height:480,bytes:39474,source:'OpenAI ChatGPT Images (image_gen / モデル・内部版非開示) 2026-12-17',rightsChecked:true,answerLeakChecked:true,designChecked:true},
 tsuzuri:{approved:true,path:'guide-tsuzuri.webp',width:480,height:480,bytes:45894,source:'OpenAI ChatGPT Images (image_gen / モデル・内部版非開示) 2026-12-17',rightsChecked:true,answerLeakChecked:true,designChecked:true}
};
function portrait(id,registered=portraitReady){
 const person=cast.find(c=>c.id===id);if(!person)return null;
 const path='guide-'+person.id+'.webp',row=registered&&Object.hasOwn(registered,id)?registered[id]:null;
 const ready=!!row&&row.approved===true&&row.path===path&&row.width===480&&row.height===480&&Number.isInteger(row.bytes)&&row.bytes>0&&row.bytes<=80000&&typeof row.source==='string'&&row.source.trim().length>0&&row.rightsChecked===true&&row.designChecked===true&&row.answerLeakChecked===true;
 return {id:person.id,name:person.name,path,width:480,height:480,ready};
}
const guideMessages={
 "office": [
  "koto",
  "ようこそ！ じけんを えらんで、ことばの てがかりを さがそう。",
  "ようこそ。事件を選び、文章の手がかりを調べよう。"
 ],
 "catalog": [
  "koto",
  "きになる じけんを えらぼう。どこからでも しらべられるよ。",
  "気になる事件から調査しよう。学年は目安だよ。"
 ],
 "storyList": [
  "koto",
  "すきな ものがたりを えらぼう。",
  "興味のある物語を選ぼう。どの章からでも調べられるよ。"
 ],
 "storyMap": [
  "koto",
  "しらべたい しょうを えらぼう。",
  "章を選んで調査しよう。終えた章も読み直せるよ。"
 ],
 "evidence": [
  "shirube",
  "といを よんで、てがかりに なる ぶんを さがそう。",
  "問いで求められていることを確かめ、本文や資料から手がかりを選ぼう。"
 ],
 "choice": [
  "shirube",
  "えらんだ ぶんと こたえを くらべよう。",
  "選んだ手がかりで説明できる答えか、選択肢を読み比べよう。"
 ],
 "result": [
  "tsuzuri",
  "こたえと てがかりを べつべつに たしかめよう。",
  "答えと根拠を別々に確認し、説明を読み直そう。"
 ],
 "summary": [
  "tsuzuri",
  "しらべた ことを ふりかえろう。",
  "調査報告書を振り返ろう。必要な問題だけ解き直すこともできるよ。"
 ],
 "board": [
  "shirube",
  "ばしょを えらんで、てがかりカードを おこう。",
  "場所の役割を読み、合う証拠カードを配置しよう。"
 ],
 "boardDone": [
  "tsuzuri",
  "おいた カードを れいと くらべよう。",
  "配置例と自分の並べ方を比べ、理由を考えよう。"
 ],
 "writing": [
  "tsuzuri",
  "てがかりを えらび、じぶんの ことばで かこう。",
  "資料を選び、構成メモを使って、自分の言葉で報告書を書こう。"
 ],
 "writingReview": [
  "tsuzuri",
  "れいと くらべて、じぶんで たしかめよう。",
  "解答例と確認観点を使って、自分の報告書を見直そう。"
 ]
};
function guide(stage,grade=3){if(typeof stage!=='string'||!Object.hasOwn(guideMessages,stage))return null;const row=guideMessages[stage],character=cast.find(c=>c.id===row[0]),low=Number.isInteger(grade)&&grade>=1&&grade<=2;if(!character)return null;return {id:character.id,name:character.name,mark:character.mark,role:low?character.lowRole:character.role,text:row[low?1:2]};}
// Keep completed investigations separate from the study and logic records.
const HISTORY_KEY='manabitane.s13.dokkai.cases.v1';
function historyStore(storage,P,E){
 const empty=()=>({version:1,cfHistory:[],cfStoryProgress:[]});
 const unique=a=>new Set(a).size===a.length;
 const routes=storyCatalog(P);
 function validReport(r){
  try{
   const s=restore(P,r);
   if(!s||!Array.isArray(r.reviews)||s.reviews.length!==r.reviews.length||!unique(r.reviews.map(x=>x.qid)))return false;
   for(const row of [...s.results,...s.reviews]){
    const q=s.items.find(x=>x.id===row.qid),v=E.result(q,row.selected,row.answer);
    if(row.correct!==v.answer||row.evidence!==v.evidence)return false;
    if(Object.hasOwn(row,'selfCorrected')&&typeof row.selfCorrected!=='boolean')return false;
   }
   const ids=r.selfCorrected??[];
   if(Object.hasOwn(r,'selfCorrected')&&!Array.isArray(r.selfCorrected))return false;
   if(!unique(ids)||ids.length!==(s.selfCorrected||[]).length)return false;
   const m=summary(s);
   return ['total','answers','exact'].every(k=>r[k]===m[k]);
  }catch{return false;}
 }
 function validStory(r){
  const route=routes.find(x=>x.id===r?.id);
  return !!route&&Array.isArray(r.completed)&&unique(r.completed)&&r.completed.every(id=>route.chapters.some(ch=>ch.caseId===id));
 }
 function read(){
  const raw=storage.getItem(HISTORY_KEY),data=raw===null?empty():JSON.parse(raw);
  if(data?.version!==1||!Array.isArray(data.cfHistory)||!Array.isArray(data.cfStoryProgress))throw Error('Invalid history');
  const visible=empty();
  for(const [key,check] of [['cfHistory',validReport],['cfStoryProgress',validStory]]){
   const rows=data[key],counts=new Map();
   for(const r of rows)counts.set(r?.id,(counts.get(r?.id)||0)+1);
   visible[key]=rows.filter(r=>counts.get(r?.id)===1&&check(r));
  }
  return {data,visible};
 }
 const state={...empty(),warning:''};
 const blocked='事件の調査記録を保存できません。元の記録はそのままです。このページで調査を続けられます。';
 try{
  const {data,visible}=read();Object.assign(state,visible);
  if(data.cfHistory.length!==visible.cfHistory.length||data.cfStoryProgress.length!==visible.cfStoryProgress.length)state.warning='一部の調査記録を表示できません。元の記録は残しています。';
 }catch{state.warning=blocked;state.locked=true;}
 function save(report,routeId,review){
  if(state.locked)return;
  try{
   const {data,visible}=read();
   const previous=visible.cfHistory.find(r=>r.id===report.id);
   if(!previous&&data.cfHistory.some(r=>r?.id===report.id))throw Error('Protected report');
   if(review){
    // A review must not supersede a newer investigation from another tab.
    if(!previous||JSON.stringify(previous.results)!==JSON.stringify(report.results))throw Error('Changed report');
    report={...previous,reviews:[...previous.reviews.filter(r=>r.qid!==review.qid),review]};
   }
   if(!validReport(report))throw Error('Invalid report');
   data.cfHistory=[...data.cfHistory.filter(r=>r?.id!==report.id),report];
   if(routeId){
    const old=visible.cfStoryProgress.find(r=>r.id===routeId);
    if(!old&&data.cfStoryProgress.some(r=>r?.id===routeId))throw Error('Protected story');
    const completed=routes.find(r=>r.id===routeId).chapters.filter(ch=>ch.caseId===report.id||old?.completed.includes(ch.caseId)).map(ch=>ch.caseId);
    data.cfStoryProgress=[...data.cfStoryProgress.filter(r=>r?.id!==routeId),{id:routeId,completed}];
   }
   storage.setItem(HISTORY_KEY,JSON.stringify(data));
  }catch{state.warning=blocked;}
 }
 return {state,save};
}
const api={historyStore,HISTORY_KEY,cases,bands,bandOf,gradeBand,dayNumber,deskReady,today,nextCase,FIRST_CASE,SECOND_CASE,THIRD_CASE,resolve,catalog,sourceGroups,start,edit,check,submit,showModel,rechecking,resultRow,retryReady,retryHint,advance,summary,remember,restore,reviewPlan,startReview,rememberReview,boardResolve,boardStart,boardEdit,boardCheck,boardResult,writingTasks,writingStart,writingEdit,writingReady,writingSubmit,writingRevise,writingResult,writingCount,writingDirty,storyCatalog,storyRemember,office,storyReturn,storyAfter,artworkPlan,artworkReady,artwork,cast,portraitReady,portrait,guide};if(typeof module==='object'&&module.exports)module.exports=api;g.DokkaiCaseFiles=api;
})(globalThis);
