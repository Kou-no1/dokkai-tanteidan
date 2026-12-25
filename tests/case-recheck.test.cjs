const test=require('node:test'),assert=require('node:assert/strict'),D=require('../case-files'),E=require('../engine'),P=require('../docs/content-ledger.json');
const initial=(selected,answer)=>D.submit({...D.start(P,'CF01'),phase:'choice',selected,answer},E);
test('retry routes and immutable first row: stage1, stage2, model, automatic result',()=>{
 const a=initial(['s1'],1);assert.equal(a.phase,'result');assert(!a.recheck);
 const b=initial(['s2'],0);assert.equal(b.recheck.step,1);assert.equal(b.phase,'evidence');assert.strictEqual(D.submit(b,E),b);assert.equal(D.retryHint(b).hint,'');
 const c=D.submit(D.edit(D.edit(D.edit(b,'clue','s3'),'next'),'answer',1),E);assert.equal(c.recheck.step,2);assert.equal(c.phase,'evidence');assert.equal(c.recheck.answerNeeded,false);assert.equal(D.edit(c,'next'),c);assert.strictEqual(c.results,b.results);
 const miss=D.submit(D.edit(c,'clue','s4'),E);assert.equal(miss.phase,'result');assert.equal(miss.recheck.solved,false);assert.strictEqual(miss.results,b.results);
 let fixed=c;for(const id of [...fixed.selected])fixed=D.edit(fixed,'clue',id);fixed=D.edit(fixed,'clue','s1');fixed=D.submit(fixed,E);
 assert.equal(fixed.recheck.solved,true);assert.equal(D.resultRow(fixed).evidence,'exact');assert.strictEqual(fixed.results,b.results);assert.deepEqual(fixed.selfCorrected,[b.items[0].id]);assert.equal(D.advance(fixed).recheck,null);
 for(const s of [b,c]){const model=D.showModel(s,E);assert.equal(model.phase,'result');assert.equal(model.recheck.solved,false);assert.strictEqual(model.results,s.results);}
});
test('answer-only retry remains on choices; extra-only retry retains answer and rejects unchanged set order',()=>{
 let a=initial(['s1'],0);assert.equal(a.phase,'choice');assert.strictEqual(D.edit(a,'back'),a);assert.strictEqual(D.submit(a,E),a);a=D.submit(D.edit(a,'answer',1),E);assert(a.recheck.solved);
 let b=initial(['s1','s2'],1);assert.equal(b.phase,'evidence');assert.equal(b.recheck.last.evidence,'extra');b=D.edit(D.edit(b,'clue','s1'),'clue','s1');assert(!D.retryReady(b));b=D.submit(D.edit(b,'clue','s2'),E);assert(b.recheck.solved);assert.equal(b.results[0].evidence,'extra');
});
