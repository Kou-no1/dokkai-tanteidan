/* Daily mysteries, based on existing authored passages. Page-session only. */
(function(g){'use strict';
const cases=[
 {id:'CF01',source:'S13-T01',title:'あかい かさの あしあと',mission:'みおの こうどうを じゅんばんに たどろう。'},
 {id:'CF02',source:'S13-T03',title:'はちの いどうを しらべよう',mission:'ゆうたちの こうどうと わけを たしかめよう。'},
 {id:'CF03',source:'S13-T47',title:'発見ノートの変化',mission:'見つけたことと、人物の気持ちや行動の変化を調べよう。'},
 {id:'CF04',source:'S13-T52',title:'案内図の工夫を調べよ',mission:'説明文から工夫とその理由を読み取ろう。'},
 {id:'CF05',source:'S13-T09',title:'図書委員の二つの提案',mission:'二つの提案と筆者の考えを比べよう。'},
 {id:'CF06',source:'S13-T11',title:'公園ベンチの調査報告',mission:'資料AとBから、分かることとまだ分からないことを調べよう。'}
];
function resolve(P,id){const c=cases.find(x=>x.id===id),p=c&&P.find(x=>x.id===c.source);if(!p||p.questions?.length!==3||p.sources||p.paragraphs||!p.questions.every(q=>q.mode==='objective'&&q.options?.length>=2&&q.evidence?.length&&Number.isInteger(q.correct)))return null;return {c,p,items:p.questions};}
function catalog(P){return cases.map(c=>resolve(P,c.id)).filter(Boolean);}
function start(P,id){const x=resolve(P,id);if(!x)return null;return {...x,index:0,phase:'evidence',selected:[],answer:null,results:[]};}
function edit(s,kind,value){if(!s||s.phase==='summary'||s.phase==='result')return s;if(kind==='clue'&&s.phase==='evidence'&&s.p.segments.some(x=>x.id===value))return {...s,selected:s.selected.includes(value)?s.selected.filter(x=>x!==value):[...s.selected,value]};if(kind==='next'&&s.phase==='evidence'&&s.selected.length)return {...s,phase:'choice'};if(kind==='answer'&&s.phase==='choice'&&Number.isInteger(value)&&value>=0&&value<s.items[s.index].options.length)return {...s,answer:value};if(kind==='back'&&s.phase==='choice')return {...s,phase:'evidence'};return s;}
function check(s,E){if(!s||s.phase!=='choice'||!s.selected.length||s.answer===null||!E?.result)return s;const q=s.items[s.index],r=E.result(q,s.selected,s.answer);return {...s,phase:'result',results:[...s.results,{qid:q.id,selected:[...s.selected],answer:s.answer,correct:r.answer,evidence:r.evidence}]};}
function advance(s){if(!s||s.phase!=='result')return s;if(s.index===s.items.length-1)return {...s,phase:'summary'};return {...s,index:s.index+1,phase:'evidence',selected:[],answer:null};}
function summary(s){if(!s||s.phase!=='summary'||s.results.length!==s.items.length)return null;return {id:s.c.id,total:s.results.length,answers:s.results.filter(r=>r.correct).length,exact:s.results.filter(r=>r.evidence==='exact').length,results:s.results.map(r=>({...r,selected:r.selected.slice()}))};}
function remember(history,s){const n=summary(s);if(!n)return history;return [...(Array.isArray(history)?history:[]).filter(x=>x.id!==n.id),n];}
const api={cases,resolve,catalog,start,edit,check,advance,summary,remember};if(typeof module==='object'&&module.exports)module.exports=api;g.DokkaiCaseFiles=api;
})(globalThis);
