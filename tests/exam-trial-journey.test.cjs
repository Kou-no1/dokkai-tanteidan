const assert=require('node:assert/strict'),test=require('node:test'),D=require('../exam-trial.js'),E=require('../engine.js'),P=require('../docs/content-ledger.json');

function submitted(id,{amount=Infinity,timed=false,flag=false,passages=P}={}){
 const s=D.start(passages,id,timed,0);
 for(let i=0;i<Math.min(amount,s.set.items.length);i++){
  assert(D.navigate(s,i,1));const q=s.set.items[i].q;
  assert(D.edit(s,q.mode==='writing'?'draft':'answer',q.mode==='writing'?q.rubric.sample:q.correct,1));
  for(const segment of q.evidence[0])assert(D.edit(s,'evidence',segment,1));
 }
 if(flag){assert(D.navigate(s,0,1));assert(D.edit(s,'flag',null,1));}
 assert(D.finish(s,timed?s.deadline:2));return s;
}
const level=(history,id='basic')=>D.journey(P,E,history).find(x=>x.id===id);
const key=x=>x.sourceId+'|'+x.targetId;
function freeze(value){if(value&&typeof value==='object'&&!Object.isFrozen(value)){Object.freeze(value);Object.values(value).forEach(freeze);}return value;}

test('the four routes begin with a single text, retain all 20 sets and leave every level open',()=>{
 const road=D.journey(P,E);
 assert.deepEqual(road.map(x=>[x.id,x.total,x.next]),[
  ['basic',4,{id:'ET04',kind:'start'}],['standard',6,{id:'ET08',kind:'start'}],
  ['advanced',7,{id:'ET14',kind:'start'}],['hard',3,{id:'ET01',kind:'start'}]
 ]);
 assert.deepEqual(road.map(x=>x.sets.map(s=>s.id)),[
  ['ET04','ET05','ET06','ET07'],['ET08','ET09','ET10','ET11','ET12','ET13'],
  ['ET14','ET15','ET16','ET17','ET18','ET19','ET20'],['ET01','ET02','ET03']
 ]);
 for(const r of road){assert(r.goal&&r.steps.length===3);assert.equal(r.attempted,0);assert.equal(r.answeredAll,0);assert.equal(r.reviewTotal,0);assert.equal(r.reviewWorked,0);assert(r.sets.every(s=>s.status==='new'&&s.answered===0));}
 assert(D.journey([],E).every(x=>x.total===0&&x.next===null));
});

test('an active, blank or individual-review session never replaces a meaningful submitted result',()=>{
 const old=submitted('ET04'),history=D.remember([],old),active=D.start(P,'ET04',false,10);
 assert(D.edit(active,'answer',0,11));assert.equal(D.remember(history,active),history);
 const blank=D.start(P,'ET04',false,10);assert(D.edit(blank,'evidence','s1',11));assert(D.edit(blank,'flag',null,11));assert(D.finish(blank,12));
 const drill=D.startReview(P,'S13-T29-Q1',10);assert(D.edit(drill,'answer',0,11));assert(D.finish(drill,12));
 for(const ignored of [blank,drill,null,undefined,{...old,set:{...old.set,id:'ET99'}},D.start(P,'ET05',false,10)])assert.equal(D.remember(history,ignored),history);
 assert.deepEqual(D.remember([],blank),[]);assert.equal(history[0],old);assert.equal(level(history).answeredAll,1);
});

test('remember retains only the latest meaningful submission per set, with stable identity and a 20-set bound',()=>{
 const first=submitted('ET04'),other=submitted('ET05'),latest=submitted('ET04',{amount:1});
 const original=[first,other],next=D.remember(original,latest);
 assert.notEqual(next,original);assert.deepEqual(original,[first,other]);assert.deepEqual(next,[other,latest]);assert.equal(next[1],latest);
 assert.equal(D.remember(next,latest),next);assert.equal(D.remember(next,other),next);
 const duplicate=[first,other,latest,other],normalized=D.remember(duplicate,null);
 assert.deepEqual(normalized,[latest,other]);assert.deepEqual(duplicate,[first,other,latest,other]);
 const all=D.catalog(P).map(t=>submitted(t.id,{amount:1})),bounded=D.remember([...all,...all,...all],null);
 assert.equal(bounded.length,20);assert.equal(new Set(bounded.map(s=>s.set.id)).size,20);assert(bounded.every((s,i)=>s===all[i]));
 assert.equal(level([first,latest]).sets.find(s=>s.id==='ET04').status,'partial');
});

test('a timed partial submission stays incomplete and overlapping paired sets receive no credit',()=>{
 const s=submitted('ET04',{amount:1,timed:true}),history=D.remember([],s),r=level(history);
 assert.equal(s.reason,'time');assert.equal(r.attempted,1);assert.equal(r.answeredAll,0);assert.deepEqual(r.next,{id:'ET04',kind:'review'});
 assert.equal(r.sets.find(x=>x.id==='ET04').status,'partial');assert.equal(r.sets.find(x=>x.id==='ET04').answered,1);
 assert.equal(r.sets.find(x=>x.id==='ET07').status,'new');assert.equal(r.sets.find(x=>x.id==='ET07').answered,0);
 s.reviewCompleted=D.reviewPlan(s,E,P).map(key);
 const worked=level(history);assert.equal(worked.reviewWorked,worked.reviewTotal);assert.equal(worked.answeredAll,0);
 assert.deepEqual(worked.next,{id:'ET04',kind:'review'});
});

test('review progress counts only current proposal keys, updates through retained references and never changes the original answers',()=>{
 const s=submitted('ET04',{flag:true}),history=D.remember([],s),answers=JSON.stringify(s.records),plan=D.reviewPlan(s,E,P);
 assert.equal(plan.length,1);assert.equal(plan[0].kind,'flag');
 assert.deepEqual(level(history).next,{id:'ET04',kind:'review'});
 s.reviewCompleted=['not-a-proposal','S13-T74-Q1|S13-T74-Q1'];assert.equal(level(history).reviewWorked,0);
 s.reviewCompleted.push(key(plan[0]),key(plan[0]));const r=level(history);
 assert.equal(D.remember(history,s),history);assert.equal(r.reviewTotal,1);assert.equal(r.reviewWorked,1);assert.equal(r.answeredAll,1);
 assert.deepEqual(r.next,{id:'ET05',kind:'start'});assert.equal(JSON.stringify(s.records),answers);
 s.reviewCompleted=[];assert.equal(level(history).reviewWorked,0);
});

test('submitting every answer is separate from correctness, and completed routes do not invent a mastery grade',()=>{
 const all=D.catalog(P).map(t=>submitted(t.id)),road=D.journey(P,E,all);
 for(const r of road){assert.equal(r.attempted,r.total);assert.equal(r.answeredAll,r.total);assert.equal(r.reviewTotal,0);assert.equal(r.next,null);}
 const wrong=D.start(P,'ET04',false,0);
 for(let i=0;i<wrong.set.items.length;i++){assert(D.navigate(wrong,i,1));const q=wrong.set.items[i].q;assert(D.edit(wrong,'answer',(q.correct+1)%q.options.length,1));}
 assert(D.finish(wrong,2));const r=level(D.remember([],wrong));
 assert.equal(r.answeredAll,1);assert.equal(r.sets[0].status,'submitted');assert(r.reviewTotal>0);assert.deepEqual(r.next,{id:'ET04',kind:'review'});
});

test('journey and remember preserve frozen content, result drafts and checks, history and Engine data without storage access',()=>{
 const passages=structuredClone(P),s=submitted('ET01',{passages}),writing=s.set.items.findIndex(x=>x.q.mode==='writing');
 assert(D.check(s,writing,0));const history=[s],before=JSON.stringify({passages,history}),savedState=E.fresh();
 savedState.grade=6;savedState.settings.large=true;const stateBefore=JSON.stringify(savedState);
 const storage={getItem(){throw Error('unexpected storage read');},setItem(){throw Error('unexpected storage write');}},engine=freeze({...E,state:freeze(savedState),readStorage(){throw Error('unexpected Engine read');},writeStorage(){throw Error('unexpected Engine write');}});
 const descriptor=Object.getOwnPropertyDescriptor(globalThis,'localStorage');Object.defineProperty(globalThis,'localStorage',{configurable:true,value:storage});
 try{freeze(passages);freeze(history);assert.equal(D.remember(history,s),history);const road=D.journey(passages,engine,history);assert.equal(road.find(x=>x.id==='hard').answeredAll,1);assert.equal(JSON.stringify({passages,history}),before);assert.equal(JSON.stringify(savedState),stateBefore);assert.equal(history[0],s);assert.equal(s.records[writing].checks.length,1);}
 finally{if(descriptor)Object.defineProperty(globalThis,'localStorage',descriptor);else delete globalThis.localStorage;}
});
