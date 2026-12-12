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
 {id:'CF12',source:'S13-T12',title:'写真一枚でどこまで分かる？',mission:'二つの資料を比べ、事実と推測を区別しよう。'}
];
function resolve(P,id){const c=cases.find(x=>x.id===id),p=c&&Array.isArray(P)&&P.find(x=>x.id===c.source);if(!p||!Array.isArray(p.questions)||!Array.isArray(p.segments)||p.sources||p.paragraphs)return null;const items=c.questionIds?c.questionIds.map(qid=>p.questions.find(q=>q.id===qid)):p.questions;if(items.length!==3||new Set(items.map(q=>q?.id)).size!==3||!items.every(q=>q?.mode==='objective'&&q.options?.length>=2&&Number.isInteger(q.correct)&&q.correct>=0&&q.correct<q.options.length&&Array.isArray(q.evidence)&&q.evidence.length&&q.evidence.every(set=>Array.isArray(set)&&set.length&&set.every(id=>p.segments.some(s=>s.id===id)))))return null;return {c,p,items};}
function catalog(P,grade='all'){if(grade!=='all'&&(!Number.isInteger(grade)||grade<1||grade>6))return [];return cases.map(c=>resolve(P,c.id)).filter(x=>x&&(grade==='all'||x.p.grade===grade)).sort((a,b)=>a.p.grade-b.p.grade||a.c.id.localeCompare(b.c.id));}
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
const api={cases,resolve,catalog,start,edit,check,advance,summary,remember,restore,reviewPlan,startReview,rememberReview};if(typeof module==='object'&&module.exports)module.exports=api;g.DokkaiCaseFiles=api;
})(globalThis);
