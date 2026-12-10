(function(g){'use strict';
const VERSION=1,KEY='manabitane.s13.dokkai.preview.v1';
const SKILLS=['順序','根拠','行動','指示語','接続語','理由','条件','中心文','心情','構成','事実と意見','要旨','表現','資料比較','複数解釈','語彙'];
const isObj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const fresh=()=>({version:VERSION,grade:null,unit:null,settings:{large:false,contrast:false,ruby:true,slowSpeech:false},attempts:[],resume:null});
const uniq=x=>[...new Set(x)];
function evidence(q,selected,answer){const sets=q.mode==='open'?(q.evidence[String(answer)]||[]):q.evidence; if(!sets.length)return 'self';const ss=uniq(selected);if(sets.some(s=>s.length===ss.length&&s.every(i=>ss.includes(i))))return 'exact';if(sets.some(s=>s.every(i=>ss.includes(i))))return 'extra';if(sets.some(s=>s.some(i=>ss.includes(i))))return 'partial';return 'missing';}
function result(q,selected,answer){return {answer:q.mode==='open'||q.mode==='writing'?null:answer===q.correct,evidence:evidence(q,selected,answer)};}
function indexOf(passages,qid){for(const p of passages){const i=p.questions.findIndex(q=>q.id===qid);if(i!==-1)return {p,q:p.questions[i],i};}return null;}
function sanitize(raw,passages){if(!isObj(raw)||raw.version!==VERSION)throw Error('対応していない保存形式です。'); const out=fresh();if(Number.isInteger(raw.grade)&&raw.grade>=1&&raw.grade<=6)out.grade=raw.grade;if(SKILLS.includes(raw.unit))out.unit=raw.unit;out.settings={large:raw.settings?.large===true,contrast:raw.settings?.contrast===true,ruby:raw.settings?.ruby!==false,slowSpeech:raw.settings?.slowSpeech===true};if(!Array.isArray(raw.attempts))throw Error('記録の形式が違います。');if(raw.attempts.length>5000)throw Error('記録が多すぎます。');
for(const a of raw.attempts){if(!isObj(a))continue;const item=indexOf(passages,a.qid);if(!item||!Number.isInteger(a.answer)||a.answer<0||a.answer>=item.q.options.length||!Array.isArray(a.selected)||!['self','hint'].includes(a.reason)||typeof a.time!=='string'||!Number.isFinite(Date.parse(a.time)))continue;const selected=uniq(a.selected.filter(s=>item.p.segments.some(x=>x.id===s)));if(!selected.length)continue;const r=result(item.q,selected,a.answer);const record={qid:a.qid,answer:a.answer,selected,reason:a.reason,hint:a.hint===true,time:new Date(a.time).toISOString(),correct:r.answer,evidence:r.evidence};if(item.q.mode==='writing')record.writing=true;if(item.q.trap&&g.ChoiceLab?.validChoice(item.q,a.trapChoice)){record.trapChoice=a.trapChoice;record.trapCorrect=g.ChoiceLab.classify(item.q,a.trapChoice);}out.attempts.push(record);}
if(isObj(raw.resume)){const item=indexOf(passages,raw.resume.qid);if(item){const selected=uniq((Array.isArray(raw.resume.selected)?raw.resume.selected:[]).filter(s=>item.p.segments.some(x=>x.id===s)));let answer=Number.isInteger(raw.resume.answer)&&raw.resume.answer>=0&&raw.resume.answer<item.q.options.length?raw.resume.answer:null;let stage=['evidence','choice','reason'].includes(raw.resume.stage)?raw.resume.stage:'evidence';if(item.q.mode==='writing'){if(selected.length&&stage!=='evidence'){stage='reason';answer=0;}else{stage='evidence';answer=null;}}out.resume={qid:item.q.id,selected,answer,stage:!selected.length?'evidence':answer===null&&stage==='reason'?'choice':stage,hint:raw.resume.hint===true};}}
return out;}
function latestFor(state,qid){return [...state.attempts].reverse().find(a=>a.qid===qid);}
function reviewIds(state){const latest=new Map();for(const a of state.attempts)latest.set(a.qid,a);return [...latest.values()].filter(a=>a.correct===false||a.correct===true&&a.evidence!=='exact'||a.hint||a.trapCorrect===false||a.writing===true&&a.evidence!=='exact').map(a=>a.qid);}
function stats(state){const latest=new Map();for(const a of state.attempts)latest.set(a.qid,a);const objective=[...latest.values()].filter(a=>a.correct!==null);return {unique:latest.size,objective:objective.length,answers:objective.filter(a=>a.correct).length,evidence:objective.filter(a=>a.evidence==='exact').length,both:objective.filter(a=>a.correct&&a.evidence==='exact'&&!a.hint).length,open:[...latest.values()].filter(a=>a.correct===null).length,review:reviewIds(state).length};}

/* Release hardening: never replace a corrupt/unsupported stored backup implicitly. */
function inspectBackup(raw,passages){const candidate=sanitize(raw,passages);if(candidate.attempts.length!==raw.attempts.length)throw Error('一部の学習記録を読み取れません。元のデータを保護するため復元を中止しました。');if(raw.resume!=null&&!candidate.resume)throw Error('途中の学習記録を読み取れません。元のデータを保護するため復元を中止しました。');return candidate;}
function readStorage(storage,passages){let raw;try{raw=storage.getItem(KEY);}catch{return {state:fresh(),locked:true,raw:null,error:true};}if(raw==null)return {state:fresh(),locked:false,raw:null,error:false};try{return {state:inspectBackup(JSON.parse(raw),passages),locked:false,raw:null,error:false};}catch{return {state:fresh(),locked:true,raw,error:true};}}
function writeStorage(storage,state,lock,explicit=false){if(lock.locked&&!explicit)return false;try{storage.setItem(KEY,JSON.stringify(state));lock.locked=false;lock.raw=null;lock.error=false;return true;}catch{lock.error=true;return false;}}
function normalizeStudyCode(value){return String(value??'').normalize('NFKC').trim().toUpperCase().replace(/[‐‑‒–—−ー]/g,'-').replace(/\s+/g,'');}
function resolveStudyCode(passages,value){const id=normalizeStudyCode(value);if(!/^S13-T\d{2}(?:-Q\d+)?$/.test(id))return null;const p=passages.find(p=>p.id===id);if(p)return {type:'passage',id:p.id};const item=indexOf(passages,id);return item?{type:'question',id:item.q.id}:null;}
function recommend(items,state){const review=new Set(reviewIds(state));return items.find(x=>review.has(x.q.id))||items.find(x=>!latestFor(state,x.q.id))||items[0]||null;}


/* Formative reading profile. Latest recorded attempt per question, no ability rating. */
function learningStatus(q,a){
 if(q.mode!=='objective')return a?'ungraded':'ungraded-new';
 if(!a)return 'new';
 const answer=a.correct===true,exact=a.evidence==='exact';
 if(!answer&&!exact)return 'both';
 if(!exact)return 'evidence';
 if(!answer)return 'answer';
 if(a.trapCorrect===false)return 'trap';
 if(a.hint===true||a.reason==='hint')return 'hint';
 return 'solid';
}
const LEARNING_REVIEW=['both','evidence','answer','trap','hint'];
function learningProfile(passages,state,grade=null){
 const latest=new Map();for(const a of state.attempts||[])latest.set(a.qid,a);
 const entries=passages.filter(p=>grade===null||p.grade===grade).flatMap(p=>p.questions.map(q=>{const attempt=latest.get(q.id)||null;return {p,q,attempt,status:learningStatus(q,attempt)};}));
 function summarize(es){
  const obj=es.filter(x=>x.q.mode==='objective'),done=obj.filter(x=>x.attempt),ungraded=es.filter(x=>x.q.mode!=='objective');
  return {total:es.length,attempted:es.filter(x=>x.attempt).length,objectiveTotal:obj.length,objectiveAttempted:done.length,answers:done.filter(x=>x.attempt.correct===true).length,evidence:done.filter(x=>x.attempt.evidence==='exact').length,independent:done.filter(x=>x.attempt.correct===true&&x.attempt.evidence==='exact'&&x.attempt.hint!==true&&x.attempt.reason!=='hint').length,hints:done.filter(x=>x.attempt.hint===true||x.attempt.reason==='hint').length,review:done.filter(x=>LEARNING_REVIEW.includes(x.status)).length,ungradedTotal:ungraded.length,ungradedAttempted:ungraded.filter(x=>x.attempt).length};
 }
 return {grade,entries,overall:summarize(entries),skills:SKILLS.map(skill=>({skill,...summarize(entries.filter(x=>x.q.skill===skill))})).filter(s=>s.total>0)};
}
function learningPlan(profile,limit=5){
 limit=Math.max(0,Math.min(5,Number.isInteger(limit)?limit:5));
 const all=profile.entries.filter(x=>x.q.mode==='objective'),review=all.filter(x=>LEARNING_REVIEW.includes(x.status)).sort((a,b)=>LEARNING_REVIEW.indexOf(a.status)-LEARNING_REVIEW.indexOf(b.status)),fresh=all.filter(x=>x.status==='new');
 const selected=[],skills=new Set(),passages=new Set();
 function pick(pool,n){while(n>0&&selected.length<limit&&pool.length){
  const i=pool.findIndex(x=>!skills.has(x.q.skill)&&!passages.has(x.p.id)),j=pool.findIndex(x=>!skills.has(x.q.skill)),k=pool.findIndex(x=>!passages.has(x.p.id));
  const x=pool.splice(i>=0?i:j>=0?j:k>=0?k:0,1)[0];selected.push(x);skills.add(x.q.skill);passages.add(x.p.id);n--;
 }}
 // Reserve up to two new problems when both review and new work exist.
 pick(review,fresh.length?Math.max(0,limit-Math.min(2,fresh.length)):limit);
 pick(fresh,limit-selected.length);
 pick(review,limit-selected.length);
 return selected;
}

const api={VERSION,KEY,SKILLS,fresh,evidence,result,sanitize,indexOf,latestFor,reviewIds,stats,inspectBackup,readStorage,writeStorage,normalizeStudyCode,resolveStudyCode,recommend,learningStatus,learningProfile,learningPlan};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.Engine=api;
})(globalThis);
