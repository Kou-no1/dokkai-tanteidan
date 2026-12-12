/* Detective notebook: read-only view of retained ordinary attempts. No reward ledger, new storage, streaks or scores. */
(function(g){'use strict';
const missions=[
 {id:'first',symbol:'01',title:'はじめの一歩',goal:1,description:'本編の問題を1問、答え合わせまで進めよう。',label:'問題'},
 {id:'clue',symbol:'02',title:'手がかりハンター',goal:3,description:'3つの異なる問題で、選んだ場所が根拠例の一組と一致したことを確かめよう。',label:'問題'},
 {id:'connect',symbol:'03',title:'根拠と答えをつなぐ',goal:3,description:'3つの異なる選択式問題で、同じ取り組みの答えと根拠がどちらも一致することを目指そう。',label:'問題'},
 {id:'skills',symbol:'04',title:'読み方コレクション',goal:3,description:'3種類の読み方の問題に、答え合わせまで取り組もう。',label:'種類'},
 {id:'genres',symbol:'05',title:'ふたつの本の世界',goal:2,description:'物語と説明文の両方に取り組もう。',label:'種類'},
 {id:'sources',symbol:'06',title:'資料の手がかり',goal:1,description:'複数の資料や表を使う本編の問題を1問、答え合わせまで進めよう。',label:'問題'},
 {id:'rewrite',symbol:'07',title:'見直し名探偵',goal:1,description:'見直したい問題ができたら、同じ問題をもう一度解き、答えまたは根拠が前より一致したことを確かめよう。',label:'問題'}
];
function profile(P,state){
 const items=(Array.isArray(P)?P:[]).flatMap(p=>(p.questions||[]).map(q=>({p,q}))),byId=new Map(items.map(x=>[x.q.id,x]));
 const first=new Set(),clue=new Set(),connect=new Set(),skills=new Set(),genres=new Set(),sources=new Set(),rewrite=new Set(),latest=new Map();
 const attempts=Array.isArray(state?.attempts)?state.attempts:[];
 for(const a of attempts){const x=byId.get(a?.qid);if(!x)continue;const {p,q}=x,prev=latest.get(q.id),objective=q.mode==='objective';first.add(q.id);skills.add(q.skill);if(['物語','説明文'].includes(p.genre))genres.add(p.genre);if(p.sources?.length)sources.add(q.id);
  if(a.evidence==='exact')clue.add(q.id);
  if(objective&&a.correct===true&&a.evidence==='exact')connect.add(q.id);
  // A genuine later attempt must follow a previous result on the same question.
  if(prev&&((objective&&prev.correct===false&&a.correct===true)||(['extra','partial','missing'].includes(prev.evidence)&&a.evidence==='exact')))rewrite.add(q.id);
  latest.set(q.id,a);
 }
 const grade=Number.isInteger(state?.grade)&&state.grade>=1&&state.grade<=6?state.grade:1;
 const pick=(predicate,preferReview=false)=>items.filter(predicate).sort((a,b)=>Math.abs(a.p.grade-grade)-Math.abs(b.p.grade-grade)|| (preferReview?Number(latest.has(b.q.id))-Number(latest.has(a.q.id)):Number(latest.has(a.q.id))-Number(latest.has(b.q.id)))||a.q.id.localeCompare(b.q.id))[0]||null;
 const reviewable=q=>{const a=latest.get(q.id);return !!a&&(q.mode==='objective'&&a.correct===false||['extra','partial','missing'].includes(a.evidence));};
 const measures={first:{count:first.size,pick:()=>pick(x=>!first.has(x.q.id))},clue:{count:clue.size,pick:()=>pick(x=>!clue.has(x.q.id)&&x.q.mode!=='open',true)},connect:{count:connect.size,pick:()=>pick(x=>x.q.mode==='objective'&&!connect.has(x.q.id),true)},skills:{count:skills.size,pick:()=>pick(x=>!skills.has(x.q.skill))},genres:{count:genres.size,pick:()=>pick(x=>['物語','説明文'].includes(x.p.genre)&&!genres.has(x.p.genre))},sources:{count:sources.size,pick:()=>pick(x=>x.p.sources?.length&&!sources.has(x.q.id))},rewrite:{count:rewrite.size,pick:()=>pick(x=>reviewable(x.q),true)}};
 const rows=missions.map(m=>{const measure=measures[m.id],count=measure.count,done=count>=m.goal,x=done?null:measure.pick();return {...m,count,progress:Math.min(count,m.goal),done,target:x?{qid:x.q.id,title:x.p.title,grade:x.p.grade,skill:x.q.skill,genre:x.p.genre}:null};});
 const seen=new Set(),rec=[];
 for(let i=attempts.length-1;i>=0&&rec.length<5;i--){const a=attempts[i],x=byId.get(a?.qid);if(!x||seen.has(a.qid))continue;seen.add(a.qid);rec.push({qid:a.qid,title:x.p.title,grade:x.p.grade,skill:x.q.skill,mode:x.q.mode,answer:x.q.mode==='objective'?a.correct:null,evidence:a.evidence});}
 return {missions:rows,completed:rows.filter(m=>m.done).length,total:rows.length,attempted:first.size,recent:rec,next:rows.find(m=>!m.done&&m.target)||null};
}
const api={missions,profile};if(typeof module==='object'&&module.exports)module.exports=api;g.DokkaiNotebook=api;
})(globalThis);
