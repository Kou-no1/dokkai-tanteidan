/* Independent practice sessions. No storage or network access; time source injected for tests. */
(function(g){'use strict';
const sets=[
 {id:'ET01',title:'説明文・情報の限界',passageIds:['S13-T73'],minutes:20},
 {id:'ET02',title:'物語文・心情と表現',passageIds:['S13-T74'],minutes:20},
 {id:'ET03',title:'長文2本文・総合実戦',passageIds:['S13-T73','S13-T74'],minutes:40}
];
const count=v=>Array.from(String(v??'').replace(/\s/gu,'')).length;
function resolve(P,id){const set=sets.find(x=>x.id===id);if(!set||!Array.isArray(P))return null;const passages=set.passageIds.map(id=>P.find(p=>p.id===id));if(passages.some(p=>!p?.paragraphs?.length||!p.questions?.length||p.questions.some(q=>!['objective','writing'].includes(q.mode))))return null;const items=passages.flatMap(p=>p.questions.map(q=>({p,q})));if(new Set(items.map(x=>x.q.id)).size!==items.length)return null;return {...set,passages,items};}
function start(P,id,timed,now){const set=resolve(P,id);if(!set||typeof timed!=='boolean'||!Number.isFinite(now))return null;return {set,timed,started:now,deadline:timed?now+set.minutes*60000:null,ended:null,reason:null,index:0,reviewIndex:0,records:set.items.map(()=>({answer:null,selected:[],draft:'',flag:false,checks:[]}))};}
const active=s=>!!s&&s.ended===null;
function remaining(s,now){if(!s?.timed)return null;return Math.max(0,Math.ceil((s.deadline-(s.ended??now))/1000));}
function elapsed(s,now){return Math.max(0,Math.floor(((s.ended??now)-s.started)/1000));}
function finish(s,now){if(!active(s)||!Number.isFinite(now))return false;const expired=s.timed&&now>=s.deadline;s.ended=expired?s.deadline:Math.max(s.started,now);s.reason=expired?'time':'submitted';return true;}
function tick(s,now){return active(s)&&s.timed&&Number.isFinite(now)&&now>=s.deadline?finish(s,now):false;}
function editable(s,now){if(!active(s)||!Number.isFinite(now))return false;tick(s,now);return active(s);}
function navigate(s,index,now){if(!editable(s,now)||!Number.isInteger(index)||index<0||index>=s.set.items.length)return false;s.index=index;return true;}
function edit(s,kind,value,now){if(!editable(s,now))return false;const {p,q}=s.set.items[s.index],r=s.records[s.index];if(kind==='answer'&&q.mode==='objective'&&(value===null||Number.isInteger(value)&&value>=0&&value<q.options.length))r.answer=value;else if(kind==='evidence'&&p.segments.some(x=>x.id===value))r.selected=r.selected.includes(value)?r.selected.filter(x=>x!==value):[...r.selected,value];else if(kind==='draft'&&q.mode==='writing'&&typeof value==='string')r.draft=value.slice(0,1000);else if(kind==='flag')r.flag=!r.flag;else return false;return true;}
function answered(item,r){return item.q.mode==='objective'?r.answer!==null:count(r.draft)>0;}
function progress(s){return {total:s.set.items.length,answered:s.set.items.filter((x,i)=>answered(x,s.records[i])).length,flagged:s.records.filter(r=>r.flag).length,evidence:s.records.filter(r=>r.selected.length>0).length};}
function summary(s,E){if(!s||active(s)||!E?.result)return null;const rows=s.set.items.map((item,i)=>{const {p,q}=item,r=s.records[i],done=answered(item,r),result=E.result(q,r.selected,r.answer);return {p,q,r,done,answer:q.mode==='objective'&&done?result.answer:null,evidence:r.selected.length?result.evidence:'unanswered',length:q.mode==='writing'?count(r.draft):null};});const obj=rows.filter(x=>x.q.mode==='objective'),writing=rows.filter(x=>x.q.mode==='writing'),selected=rows.filter(x=>x.r.selected.length);return {rows,total:rows.length,objective:{total:obj.length,answered:obj.filter(x=>x.done).length,correct:obj.filter(x=>x.answer===true).length,incorrect:obj.filter(x=>x.answer===false).length,unanswered:obj.filter(x=>!x.done).length},evidence:{total:rows.length,selected:selected.length,exact:selected.filter(x=>x.evidence==='exact').length,extra:selected.filter(x=>x.evidence==='extra').length,partial:selected.filter(x=>x.evidence==='partial').length,missing:selected.filter(x=>x.evidence==='missing').length,unanswered:rows.length-selected.length},writing:{total:writing.length,answered:writing.filter(x=>x.done).length,within:writing.filter(x=>x.done&&x.length>=x.q.rubric.min&&x.length<=x.q.rubric.max).length,unanswered:writing.filter(x=>!x.done).length},flagged:rows.filter(x=>x.r.flag).length};}
function check(s,index,criterion){if(!s||active(s)||!Number.isInteger(index)||!Number.isInteger(criterion))return false;const q=s.set.items[index]?.q,r=s.records[index];if(q?.mode!=='writing'||!answered(s.set.items[index],r)||criterion<0||criterion>=q.rubric.criteria.length)return false;r.checks=r.checks.includes(criterion)?r.checks.filter(i=>i!==criterion):[...r.checks,criterion];return true;}
function format(seconds){const n=Math.max(0,Math.floor(seconds||0));return String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');}
const api={sets,resolve,start,active,remaining,elapsed,finish,tick,navigate,edit,answered,progress,summary,check,format,count};if(typeof module==='object'&&module.exports)module.exports=api;g.ExamTrial=api;
})(globalThis);
