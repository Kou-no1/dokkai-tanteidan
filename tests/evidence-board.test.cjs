const assert=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),path=require('node:path');
const P=require('../docs/content-ledger.json'),B=require('../evidence-board.js'),D=require('../case-files.js'),X=require('../discovery.js');
const g={};new Function('globalThis',fs.readFileSync(path.join(__dirname,'..','engine.js'),'utf8'))(g);const E=g.Engine;
const run=(segments,q,selected,answer)=>{const r=E.result(q,selected,answer);return {r,b:B.view({segments,question:q,selected,phase:'result',outcome:{evidence:r.evidence,answer:r.answer},answerText:q.options[q.correct]})};};

test('trace, un-trace and stroke mode keep selection order and ignore unknown sentences',()=>{
 const segs=[{id:'s1',text:'a'},{id:'s2',text:'b'},{id:'s3',text:'c'}];
 let sel=B.toggle(segs,[],'s2');sel=B.toggle(segs,sel,'s1');assert.deepEqual(sel,['s2','s1']);
 assert.deepEqual(B.toggle(segs,sel,'s2'),['s1']);assert.deepEqual(B.toggle(segs,sel,'s9'),['s2','s1']);
 assert.equal(B.strokeMode(sel,'s1'),'remove');assert.equal(B.strokeMode(sel,'s3'),'add');
 assert.deepEqual(B.cards(segs,sel).map(c=>c.id),['s2','s1']);
});

test('before submission the board never shows the answer, glowing sentences or threads (all 19 cases, every phase)',()=>{
 for(const c of D.cases){const x=D.resolve(P,c.id);for(const q of x.items){const others=x.p.segments.map(s=>s.id);for(const phase of ['evidence','choice']){const b=B.view({segments:x.p.segments,question:q,selected:others.slice(0,2),phase,outcome:{evidence:'exact',answer:true},answerText:q.options[q.correct]});
  assert.equal(b.submitted,false);assert.equal(b.answer,null);assert.deepEqual(b.glow,[]);assert.deepEqual(b.threads,[]);assert.equal(b.verdict,null);assert(b.cards.every(k=>k.state==='picked'));
  const html=B.html(b);assert(!html.includes('eb-target-a'));assert(!html.includes('data-verdict'));assert(!/data-threads="[^"]+"/.test(html));}}}
});

test('the four evidence() results map to the design table (exact / extra / partial / missing)',()=>{
 const x=D.resolve(P,'CF01'),q=x.items[0],segs=x.p.segments; // Q1 evidence = s1
 let {r,b}=run(segs,q,['s1'],q.correct);assert.equal(r.evidence,'exact');assert.deepEqual(b.threads,['s1']);assert.equal(b.float,true);assert.equal(b.answer,q.options[q.correct]);assert(b.cards.every(c=>c.state==='linked'));assert.equal(b.line,'つながった！');assert.equal(b.complete,true);
 ({r,b}=run(segs,q,['s1','s3'],q.correct));assert.equal(r.evidence,'extra');assert.deepEqual(b.threads,['s1']);assert.equal(b.cards.find(c=>c.id==='s3').state,'dropped');assert.equal(b.cards.find(c=>c.id==='s1').state,'linked');assert.equal(b.float,false);assert.deepEqual(b.glow,[]);
 ({r,b}=run(segs,q,['s2'],q.correct));assert.equal(r.evidence,'missing');assert.deepEqual(b.threads,[]);assert.deepEqual(b.glow,['s1']);assert.equal(b.retrace,true);assert.equal(b.cards[0].state,'dropped');assert.equal(b.complete,false);
 // partial needs a two-sentence example
 let found=false;for(const c of D.cases){const y=D.resolve(P,c.id);for(const q2 of y.items){const ex=q2.evidence.find(s=>s.length>=2);if(!ex)continue;const res=run(y.p.segments,q2,[ex[0]],q2.correct);if(res.r.evidence!=='partial')continue;found=true;assert.deepEqual(res.b.threads,[ex[0]]);assert(res.b.glow.length>=1);assert(!res.b.glow.includes(ex[0]));assert.equal(res.b.retrace,true);assert.match(res.b.line,/あと/);}}assert(found,'a partial case exists');
});

test('board uses the same closest example as 「今回の発見」 for every case-file question and many selections',()=>{
 let n=0;for(const c of D.cases){const x=D.resolve(P,c.id);const ids=x.p.segments.map(s=>s.id);for(const q of x.items){const picks=[[ids[0]],[ids.at(-1)],ids.slice(0,2),ids.slice(1,3),...q.evidence,...q.evidence.map(s=>[...s,ids.find(i=>!s.includes(i))].filter(Boolean)),...q.evidence.map(s=>s.slice(0,1))];
  for(const sel of picks){const own=B.closest(x.p.segments,q,sel),ref=X.compare(x.p,q,sel,q.correct,E).best;assert.deepEqual({example:own.example,shared:own.shared,missing:own.missing,additional:own.additional},{example:ref.example,shared:ref.shared,missing:ref.missing,additional:ref.additional});n++;
   const r=E.result(q,sel,q.correct),b=B.view({segments:x.p.segments,question:q,selected:sel,phase:'result',outcome:{evidence:r.evidence,answer:r.answer},answerText:'x'});assert.equal(b.verdict,r.evidence);
   if(r.evidence==='exact')assert(b.cards.every(k=>k.state==='linked'));if(r.evidence==='extra')assert(b.cards.some(k=>k.state==='dropped')&&b.cards.some(k=>k.state==='linked'));if(r.evidence==='partial')assert(b.glow.length>0&&b.threads.length>0);if(r.evidence==='missing')assert(b.glow.length>0&&b.threads.length===0);}}}
 assert(n>200);
});

test('retracing after partial/missing only accepts glowing sentences, adds linked cards and completes; record is untouched',()=>{
 const x=D.resolve(P,'CF01'),q=x.items[0],segs=x.p.segments,r=E.result(q,['s2'],q.correct),outcome={evidence:r.evidence,answer:r.answer};
 const b0=B.view({segments:segs,question:q,selected:['s2'],phase:'result',outcome,answerText:'x'});
 assert.deepEqual(B.retrace(b0,[],'s4'),[]);const again=B.retrace(b0,[],'s1');assert.deepEqual(again,['s1']);
 const b1=B.view({segments:segs,question:q,selected:['s2'],phase:'result',outcome,retraced:again,answerText:'x'});
 assert.equal(b1.complete,true);assert.equal(b1.fixed,true);assert.deepEqual(b1.glow,[]);assert.deepEqual(b1.threads,['s1']);assert.equal(b1.cards.find(c=>c.id==='s1').state,'linked');assert.equal(b1.cards.find(c=>c.id==='s1').retraced,true);assert.equal(b1.line,'直してつながった');assert.notEqual(b1.line,'つながった！');assert.equal(b1.verdict,'missing');
 const low=B.view({segments:segs,question:q,selected:['s2'],phase:'result',outcome,retraced:again,low:true,answerText:'x'});assert.equal(low.line,'なおして つながった');
 const h1=B.html(b1);assert(h1.includes('data-fixed="true"'));assert(h1.includes('eb-card-tag'));assert(/eb-dropped[\s\S]*data-card="s2"/.test(h1),'dropped card in its own row');assert(!/class="eb-cards"[^>]*>[^]*?data-card="s2"[^]*?<\/ol><svg/.test(h1),'dropped card not mixed with kept cards');
 assert.equal(B.view({segments:segs,question:q,selected:['s1'],phase:'result',outcome:{evidence:'exact',answer:true}}).retrace,false);
});

test('「わかった！」 keeps at most two sentences of the existing explanation; markup escapes text',()=>{
 assert.equal(B.brief('一つ目。二つ目。三つ目。'),'一つ目。二つ目。');assert.equal(B.brief('ひとつ'),'ひとつ');
 for(const p of P)for(const q of p.questions)assert((B.brief(q.explanation).match(/[。！？]/g)||[]).length<=2);
 const html=B.html(B.view({segments:[{id:'s1',text:'<b>'}],question:{prompt:'"q"'},selected:['s1']}));assert(!html.includes('<b>'));assert(html.includes('&lt;b&gt;'));assert(!/点|順位|ランキング/.test(html));
});

test('difficulty bands, today and next case: 見習い/一人前/名人 cover all 19 cases; first-timer second case is CF08',()=>{
 const all=D.bands.flatMap(b=>D.catalog(P,b.id).map(x=>x.c.id));assert.equal(all.length,19);assert.equal(new Set(all).size,19);
 assert.deepEqual(D.bands.map(b=>b.label),['見習い','一人前','名人']);
 assert(D.catalog(P,'novice').every(x=>x.p.grade<=2));assert(D.catalog(P,'regular').every(x=>x.p.grade>=3&&x.p.grade<=4));assert(D.catalog(P,'master').every(x=>x.p.grade>=5||x.c.hard));
 for(const id of ['CF13','CF14','CF15','CF16','CF17','CF18'])assert(D.catalog(P,'master').some(x=>x.c.id===id));
 assert.equal(D.gradeBand(1),'novice');assert.equal(D.gradeBand(4),'regular');assert.equal(D.gradeBand(6),'master');assert.equal(D.gradeBand(null),'novice');
 const d1=new Date(2026,11,14),d2=new Date(2026,11,15);assert.equal(D.today(P,'regular',d1),D.today(P,'regular',new Date(2026,11,14,23,59)));assert.notEqual(D.today(P,'regular',d1),D.today(P,'regular',d2));
 for(let i=0;i<8;i++)assert(D.catalog(P,'master').some(x=>x.c.id===D.today(P,'master',new Date(2026,0,1+i))));
 assert.equal(D.nextCase(P,'CF01',['CF01'],true),'CF08');assert.notEqual(D.nextCase(P,'CF01',['CF01'],false),'CF08');assert.equal(D.nextCase(P,'CF01',['CF01','CF08'],true)!=='CF08',true);
 const x=D.resolve(P,'CF08');assert(x.items.some(q=>q.skill==='指示語'&&q.prompt.includes('この はこ')));
 // grade filters for teachers keep working
 for(let n=1;n<=6;n++)assert.equal(D.catalog(P,n).length,n===2?3:n<=4?2:5);assert.equal(D.catalog(P,'hard').length,6);assert.deepEqual(D.catalog(P,'bogus'),[]);
});

test('success wording only when own evidence and answer both match; a wrong answer is shown next to the correct one',()=>{
 const x=D.resolve(P,'CF01'),q=x.items[0],segs=x.p.segments,wrong=(q.correct+1)%q.options.length;
 const ok=B.view({segments:segs,question:q,selected:['s1'],phase:'result',outcome:{evidence:'exact',answer:true},answerText:q.options[q.correct],pickedText:q.options[q.correct]});
 assert.equal(ok.line,'つながった！');assert.equal(ok.picked,null);assert.equal(ok.float,true);
 const ng=B.view({segments:segs,question:q,selected:['s1'],phase:'result',outcome:{evidence:'exact',answer:false},answerText:q.options[q.correct],pickedText:q.options[wrong]});
 assert.notEqual(ng.line,'つながった！');assert.equal(ng.line,'根拠はつながった');assert.equal(ng.picked,q.options[wrong]);assert.equal(ng.float,false);
 const h=B.html(ng);assert(h.includes('eb-target-picked'));assert(h.includes(q.options[wrong]));assert(h.includes('data-answer="review"'));
 for(const v of ['extra','partial','missing'])assert.notEqual(B.view({segments:segs,question:q,selected:['s2'],phase:'result',outcome:{evidence:v,answer:true},answerText:'x'}).line,'つながった！',v);
});
