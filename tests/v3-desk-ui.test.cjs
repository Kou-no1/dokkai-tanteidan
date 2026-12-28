const assert=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),path=require('node:path');
const src=n=>fs.readFileSync(path.join(__dirname,'..',n),'utf8');
// Boot the real app.js with the full script order from index.html in a minimal DOM stub.
function boot(saved,Clock=Date){const g={};const order=[...src('index.html').matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]).filter(n=>n!=='app.js');
 const keep=['DokkaiCaseFiles','DokkaiEvidenceBoard','DokkaiDiscovery','DokkaiNotebook','DokkaiLessonGuide','DokkaiFinalCase','ExamTrial','DokkaiHero','DokkaiHeroMedia','LogicLab'];
 for(const n of order){try{new Function('globalThis','module',src(n))(g,undefined);}catch(e){if(!/scene-rain/.test(n))throw Error(n+': '+e.message);}}
 for(const k of Object.keys(g))globalThis[k]=g[k];
 const storage=saved?{...saved}:{},events={};let html='';
 const stub={focus(){},scrollIntoView(){}};const main={get innerHTML(){return html},set innerHTML(v){html=v},querySelector(s){return s==='#question-work'&&!html.includes('id="question-work"')?null:stub},querySelectorAll(){return []},focus(){},addEventListener(k,fn){events[k]=fn}};
 const els={};const body={classes:new Set(),classList:{toggle(c,on){on?body.classes.add(c):body.classes.delete(c)}}};
 const document={querySelector(s){return s==='#main'?main:(els[s]??={textContent:'',addEventListener(k,fn){this['on'+k]=fn}})},documentElement:{classList:{toggle(){}}},body};
 const window={scrollTo(){},addEventListener(){},print(){}};const localStorage={getItem:k=>storage[k]??null,setItem:(k,v)=>{if(Object.isFrozen(storage))throw Error('quota');storage[k]=v},removeItem:k=>{delete storage[k]}};
 new Function('PASSAGES','Engine','Curriculum','ReadingAid','ChoiceLab','LongRead','Aptitude','InfoLab','PrintStudio','document','window','localStorage','navigator','location','Date',src('app.js'))(g.PASSAGES,g.Engine,g.Curriculum,g.ReadingAid,g.ChoiceLab,g.LongRead,g.Aptitude,g.InfoLab,g.PrintStudio,document,window,localStorage,{},{protocol:'file:'},Clock);
 return {g,storage,body,els,get html(){return html},click(a){events.click({target:{closest:()=>({dataset:{act:a},disabled:false})}})}};}
const acts=h=>[...h.matchAll(/data-act="([^"]+)"/g)].map(m=>m[1]);
const text=h=>h.replace(/<rt>[^<]*<\/rt>|<rp>[^<]*<\/rp>/g,'').replace(/<[^>]+>/g,'');
const KEY='manabitane.s13.dokkai.preview.v1';

function assertNeutral(html,count,label){
 const pairs=[...html.matchAll(/<button [^>]*data-act="caseClue:[^"]+" class="([^"]*)"[^>]*><span class="([^"]*)"/g)]
  .map(([,button,number])=>[button,number]);
 assert(count>=2,label);
 assert.equal(pairs.length,count,label+' all sentences');
 for(const pair of pairs){
  assert.match(pair[0],/^segment eb-seg\b/,label);
  assert.match(pair[1],/\bnum\b/,label);
  assert.deepEqual(pair,pairs[0],label+' unequal button or number classes');
 }
 assert.doesNotMatch(html,/eb-hint|☝/,label);
}

test('fresh start: 0 taps to CF01 investigation; no grade picker, menus, hero, numbers or notices on the first screen',()=>{
 const b=boot(),h=b.html,t=text(h);
 assert(t.includes('あかい かさの あしあと'));assert(t.includes('みおが いちばん さきに したことは？'));
 for(const s of ['s1','s2','s3','s4'])assert(h.includes('data-act="caseClue:'+s+'"'));assert(h.includes('class="eb-board"'));assert(h.includes('data-act="caseNext"'));
 assert(!h.includes('data-act="grade:'));assert(!h.includes('data-home-group'));assert(!h.includes('hero-banner'));assert(!h.includes('hero-stats'));assert(!h.includes('なんねんせい'));assert(!h.includes('何を学びたい'));
 assert(!/学習記録|保存|教員レビュー/.test(t.replace(/本編教材：[^）]*）/,'')));assert(b.body.classes.has('eb-desk'));assert.equal(b.els['#home'].disabled,true,'logo not pressable on the top screen');
 // Only play actions and reading aids, plus one link out; header adds 先生・保護者へ and 文字・設定.
 const other=acts(h).filter(a=>!/^(caseClue|caseNext|caseRead|stopSpeech)\b/.test(a));assert.deepEqual(other,['moreHome']);
 assertNeutral(h,4,'first CF01');
 assert.equal((h.match(/class="num eb-cue"/g)||[]).length,4);assert(t.includes('文を なぞって、てがかりを さがそう'));assert(h.includes('eb-teacher-only'));
 assert.equal(b.storage[KEY],undefined,'opening does not write storage');
});

test('trace / untrace makes a card on the board; answer and correct evidence stay hidden until 「たしかめる」',()=>{
 const b=boot();b.click('caseClue:s2');assert(b.html.includes('data-act="caseClue:s2"'));assert(/caseClue:s2"[^>]*aria-pressed="true"/.test(b.html));assert(b.html.includes('data-card="s2"'));
 b.click('caseClue:s2');assert(!b.html.includes('data-card="s2"'));b.click('caseClue:s2');
 b.click('caseNext');assert(b.html.includes('data-act="caseAnswer:0"'));const before=b.html;
 assert(!before.includes('eb-target-a'));assert(!before.includes('is-glow'));assert(!before.includes('data-verdict'));assert(!before.includes('cf-result'));
 b.click('caseAnswer:0');assert(!b.html.includes('eb-target-a'));b.click('caseCheck');if(acts(b.html).includes('caseModel'))b.click('caseModel');
 const h=b.html;assert(h.includes('data-verdict="missing"'));assert(/caseClue:s1"[^>]*class="segment eb-seg is-glow|class="segment eb-seg is-glow[^"]*"[^>]*data-act="caseClue:s1"/.test(h)||h.includes('is-glow'));assert(text(h).includes('光る文をなぞろう')||text(h).includes('ひかる 文を なぞろう'));assert(h.includes('eb-target-a'));
 // retrace the glowing sentence: practice only, the board completes
 assert(text(h).includes('えらんだ'),'chosen answer visible');assert(h.includes('eb-target-picked'));
 b.click('caseClue:s1');assert(b.html.includes('data-complete="true"'));assert(b.html.includes('data-fixed="true"'));assert(text(b.html).includes('なおして つながった'));assert(!text(b.html).includes('つながった！'),'fixed result is not shown as a hit');assert(b.html.includes('eb-dropped'));
});

test('exact result: threads, answer floats, 「わかった！」 1–2 sentences and the 根拠 naming only on case 1 question 1',()=>{
 const b=boot(),D=b.g.DokkaiCaseFiles,x=D.resolve(b.g.PASSAGES,'CF01');
 for(let i=0;i<3;i++){const q=x.items[i];for(const id of q.evidence[0])b.click('caseClue:'+id);b.click('caseNext');b.click('caseAnswer:'+q.correct);b.click('caseCheck');if(acts(b.html).includes('caseModel'))b.click('caseModel');const h=b.html,t=text(h);
  assert(h.includes('data-verdict="exact"'));assert(h.includes('is-float'));assert(t.includes('つながった！'));assert(t.includes('わかった！'));assert(h.includes('data-discovery-evidence="exact"'));
  assert.equal(t.includes('答えの もとに なる 文が『根拠』。')||t.includes('答えの もとに なる 文が『根拠』'),i===0,'naming once');assert(!/\d+\s*点|順位/.test(t));
  b.click('caseAdvance');}
 assert(b.html.includes('cf-report'));assert(b.html.includes('data-act="caseNextCase"'));assert(b.html.includes('data-act="caseBoard:CF01"'));assert(text(b.html).includes('教科書の 1ページで'));
 b.click('caseNextCase');assert(text(b.html).includes('ほんを かえす はこの なぞ'),'second case for a first-timer is CF08');assert(b.html.includes('data-act="moreHome"'));
 // home keeps the current desk case
 b.click('moreHome');b.click('home');assert(text(b.html).includes('ほんを かえす はこの なぞ'));
 // evidence shelf in the notebook (page session only)
 b.click('notebook');assert(b.html.includes('data-shelf="CF01"'));assert.equal(b.storage[KEY],undefined,'case files never write the study record');
});

test('old saved data: grade band gives 「今日の事件」, records and settings survive, storage is not rewritten',()=>{
 const g={};new Function('globalThis',src('content.js'))(g);
 for(const [grade,band] of [[4,'regular'],[1,'novice'],[6,'master'],[null,'novice']]){
  const saved={version:1,grade,unit:null,settings:{large:true,contrast:false,ruby:true,slowSpeech:false},attempts:[{qid:'S13-T01-Q1',answer:1,selected:['s1'],reason:'self',hint:false,time:'2026-12-01T00:00:00.000Z'}],resume:null};
  const raw=JSON.stringify(saved),b=boot({[KEY]:raw}),D=b.g.DokkaiCaseFiles,id=D.today(b.g.PASSAGES,band,new Date()),x=D.resolve(b.g.PASSAGES,id);
  assert(text(b.html).includes(x.c.title.replace(/<[^>]+>/g,'')),grade+' '+id);assert(text(b.html).includes('今日の事件')||text(b.html).includes('きょうの 事件'));assert.equal(b.storage[KEY],raw);
  b.click('records');assert(b.html.length>0);b.click('notebook');assert.equal(b.storage[KEY],raw);}
});

test('teacher page has grades, exam, print, study code, guides; case catalog uses play words for children and grades for teachers',()=>{
 const b=boot();b.click('teacherHome');const h=b.html;for(let n=1;n<=6;n++)assert(h.includes('data-act="grade:'+n+'"'));for(const a of ['exam','printStudio','studyCode','adult','caseTeacher'])assert(h.includes('data-act="'+a+'"'),a);assert(text(h).includes('学習記録はこの端末内のみ'));
 b.click('moreHome');assert.equal(b.els['#home'].disabled,false,'logo goes home from other screens');assert(b.html.includes('hero'));assert(b.html.includes('cf-office'));assert(!b.html.includes('data-act="grade:'));
 b.click('caseHome');assert(b.html.includes('data-act="caseLevel:novice"'));assert(b.html.includes('data-act="caseLevel:master"'));assert(!b.html.includes('data-act="caseLevel:3"'));assert(text(b.html).includes('見習い'));assert(!b.html.includes('cf-source-id'));
 b.click('caseLevel:master');assert.equal((b.html.match(/class="card cf-file"/g)||[]).length,10);
 b.click('teacherHome');b.click('caseTeacher');assert(b.html.includes('data-act="caseLevel:3"'));assert(b.html.includes('cf-source-id'));b.click('caseLevel:3');assert.equal((b.html.match(/class="card cf-file"/g)||[]).length,2);
});

const solve=(b,q,ok=true)=>{for(const id of q.evidence[0])b.click('caseClue:'+id);b.click('caseNext');b.click('caseAnswer:'+(ok?q.correct:(q.correct+1)%q.options.length));b.click('caseCheck');if(acts(b.html).includes('caseModel'))b.click('caseModel');b.click('caseAdvance');};
test('review fixes: no retrace carry-over; logo inert while the desk (home) is on screen, active in reviews and elsewhere; desk review has a way back',()=>{
 const b=boot(),D=b.g.DokkaiCaseFiles,P=b.g.PASSAGES;assert.equal(b.els['#home'].disabled,true);
 b.click('caseClue:s2');assert.equal(b.els['#home'].disabled,true,'still the first screen while collecting');b.click('caseNext');assert.equal(b.els['#home'].disabled,true);b.click('caseAnswer:0');b.click('caseCheck');if(acts(b.html).includes('caseModel'))b.click('caseModel');assert.equal(b.els['#home'].disabled,true,'result on the desk is still home');
 b.click('caseClue:s1');assert(b.html.includes('data-fixed="true"'));
 // leaving and coming back keeps the completed practice
 b.click('moreHome');assert.equal(b.els['#home'].disabled,false,'other screens: logo goes home');b.click('home');assert(b.html.includes('data-fixed="true"'),'retrace survives a trip away');assert(text(b.html).includes('なおして つながった'));
 // leave without advancing, open a story case: nothing is pre-pressed
 b.click('moreHome');b.click('caseStoryHome');const map=acts(b.html).find(a=>a.startsWith('caseStoryMap:'));b.click(map);const open=acts(b.html).find(a=>a.startsWith('caseStoryOpen:'));b.click(open);
 assert(b.html.includes('data-act="caseClue:s1"'));assert(!/data-act="caseClue:[^"]+"[^>]*aria-pressed="true"/.test(b.html),'no sentence pre-pressed');assert(!b.html.includes('is-glow'));assert(!b.html.includes('data-card='));
 // desk review: the way back to the report exists
 const b2=boot(),x=D.resolve(P,'CF01');for(const q of x.items)solve(b2,q,false);const rv=acts(b2.html).find(a=>a.startsWith('caseReview:'));assert(rv);assert.equal(b2.els['#home'].disabled,true,'report on the desk is home');b2.click(rv);assert(b2.html.includes('data-act="caseReturn"'));assert.equal(b2.els['#home'].disabled,false,'review: logo returns to the report');b2.click('home');assert(b2.html.includes('cf-report'));
 // CF08 (second desk case) is home too
 b2.click('caseNextCase');assert.equal(b2.els['#home'].disabled,true);b2.click('caseHome');assert.equal(b2.els['#home'].disabled,false);b2.click('caseOpen:CF02');assert.equal(b2.els['#home'].disabled,false,'a case opened from the catalog is not home');b2.click('home');assert(text(b2.html).includes('ほんを かえす はこの なぞ'));
});
test('review fixes: second case stays CF08 after the board detour; the top-screen report follows the latest investigation',()=>{
 const b=boot(),D=b.g.DokkaiCaseFiles,P=b.g.PASSAGES,x=D.resolve(P,'CF01');for(const q of x.items)solve(b,q,false);
 b.click('caseBoard:CF01');b.click('caseBoardBack');assert(b.html.includes('data-act="caseNextCase"'));
 b.click('caseHome');b.click('caseOpen:CF01');for(const q of x.items)solve(b,q,true);b.click('home');assert(b.html.includes('cf-report'));assert(!acts(b.html).some(a=>a.startsWith('caseReview:')),'latest 3/3 report on the top screen');
 b.click('caseNextCase');assert(text(b.html).includes('ほんを かえす はこの なぞ'));
});
test('review fixes: a grade chosen before playing applies at once; today never picks a table/graph case',()=>{
 const b=boot(),D=b.g.DokkaiCaseFiles,P=b.g.PASSAGES;b.click('teacherHome');b.click('grade:6');b.click('home');const id=D.today(P,'master',new Date());assert(text(b.html).includes(D.resolve(P,id).c.title));assert(!D.resolve(P,id).p.sources);
 for(const band of ['novice','regular','master'])for(let k=0;k<30;k++){const t=D.resolve(P,D.today(P,band,new Date(2027,0,1+k)));assert(!t.p.sources&&!t.c.hard,band+' '+t.c.id);}
 assert.deepEqual([...new Set(Array.from({length:30},(_,k)=>D.today(P,'master',new Date(2027,0,1+k))))].sort(),['CF05','CF06','CF11','CF12']);
});

test('all 24 learning entries (incl. 受験実戦モード) appear exactly once across 「もっと見る」 and 「先生・保護者へ」',()=>{
 const b=boot();b.click('moreHome');const more=b.html;b.click('teacherHome');const teacher=b.html;const cards=h=>[...h.matchAll(/<button[^>]*class="card[^"]*"[^>]*>/g)].map(x=>x[0].match(/data-act="([^"]+)"/)[1]);
 const all=[...cards(more),...cards(teacher)];assert.equal(all.length,24);assert.equal(new Set(all).size,24);
 for(const id of ["trialHome","r08Home","courseHome","free","unknown","logicHome","miniHome","readingMapHome","vocabHome","choiceLab","longRead","writingLabHome","techMap","techniques","exam","aptitude","transfer","infoLab","functions","review","skillreport","records","printStudio","studyCode"])assert(all.includes(id),id);
 for(const id of ["exam","trialHome","aptitude","printStudio","studyCode"])assert(cards(teacher).includes(id),id);
});

test('review fixes: next case right after returning from the board is CF08 (direct repro)',()=>{
 const b=boot(),D=b.g.DokkaiCaseFiles,x=D.resolve(b.g.PASSAGES,'CF01');for(const q of x.items)solve(b,q,false);
 b.click('caseBoard:CF01');b.click('caseBoardBack');assert(b.html.includes('cf-report'));b.click('caseNextCase');assert(text(b.html).includes('ほんを かえす はこの なぞ'));assert.equal(b.els['#home'].disabled,true);
});

test('third review: retrace belongs to each investigation (no mixing between the desk and a catalog run; kept across trips)',()=>{
 const b=boot();
 // desk CF01: s2 + wrong answer, left missing (not fixed)
 b.click('caseClue:s2');b.click('caseNext');b.click('caseAnswer:0');b.click('caseCheck');if(acts(b.html).includes('caseModel'))b.click('caseModel');assert(b.html.includes('data-fixed="false"'));
 // catalog CF01: s4 only, then fix with s1
 b.click('moreHome');b.click('caseHome');b.click('caseOpen:CF01');b.click('caseClue:s4');b.click('caseNext');b.click('caseAnswer:0');b.click('caseCheck');if(acts(b.html).includes('caseModel'))b.click('caseModel');b.click('caseClue:s1');assert(b.html.includes('data-fixed="true"'));
 // back home: the desk run was never fixed
 b.click('home');assert(b.html.includes('data-verdict="missing"'));assert(b.html.includes('data-fixed="false"'),'desk must not inherit the catalog retrace');assert(!text(b.html).includes('なおして つながった'));
 // fix the desk run, open another case, come back: still fixed
 b.click('caseClue:s1');assert(b.html.includes('data-fixed="true"'));b.click('moreHome');b.click('caseHome');b.click('caseOpen:CF02');b.click('home');assert(b.html.includes('data-fixed="true"'),'desk keeps its own fixed practice');
 // the next question starts clean
 b.click('caseAdvance');assert(!b.html.includes('data-retraced'));assert(!/data-act="caseClue:[^"]+"[^>]*aria-pressed="true"/.test(b.html));
});
test('third review: no guide toggle on any desk case (CF08 home keeps 3 controls)',()=>{
 const b=boot(),D=b.g.DokkaiCaseFiles,x=D.resolve(b.g.PASSAGES,'CF01');for(const q of x.items)solve(b,q,true);b.click('caseNextCase');
 assert(text(b.html).includes('ほんを かえす はこの なぞ'));assert.deepEqual(acts(b.html).filter(a=>!/^(caseClue|caseNext|caseRead|stopSpeech)\b/.test(a)),['moreHome']);
});

test('rc.83: first three desk reports use CF01 → CF08 → CF19 and skip solved CF19',()=>{
 const b=boot(),D=b.g.DokkaiCaseFiles,P=b.g.PASSAGES;
 for(const id of ['CF01','CF08','CF19']){
  const {c,items}=D.resolve(P,id);
  assert(text(b.html).includes(c.title));
  for(const q of items){
   for(const sid of q.evidence[0])b.click('caseClue:'+sid);
   b.click('caseNext');b.click('caseAnswer:'+q.correct);b.click('caseCheck');if(acts(b.html).includes('caseModel'))b.click('caseModel');
   assert(b.html.includes('data-verdict="exact"'));b.click('caseAdvance');
  }
  assert(b.html.includes('cf-report'));
  if(id!=='CF19')b.click('caseNextCase');
 }
 assert.notEqual(D.nextCase(P,'CF08',['CF01','CF08','CF19'],true),'CF19');
});

test('all cases have neutral sentence numbers before selection',()=>{
 const b=boot();b.click('caseClue:s1');b.click('caseClue:s1');assert(!b.html.includes('eb-cue'));
 const cases=b.g.DokkaiCaseFiles.cases;
 assert.equal(cases.length,19);
 for(const {id} of cases){
  const page=boot();page.click('moreHome');page.click('caseHome');page.click('caseOpen:'+id);
  assert(text(page.html).includes('CASE '+id.slice(2)),id);
  const D=b.g.DokkaiCaseFiles,{p}=D.resolve(b.g.PASSAGES,id),groups=D.sourceGroups(p);
  const sentences=groups.length?groups.filter(g=>g.kind==='text').flatMap(g=>g.segments):p.segments;
  assertNeutral(page.html,sentences.length,'catalog '+id);
 }
});

test('daily desk has neutral buttons and numbers for every non-source case',()=>{
 const {DokkaiCaseFiles:D,PASSAGES:P}=boot().g;
 const seen=new Set();
 for(const [grade,band] of [[1,'novice'],[3,'regular'],[6,'master']]){
  const expected=D.catalog(P,band).filter(x=>!x.p.sources).map(x=>x.c.id);
  const visited=new Set();
  const raw=JSON.stringify({version:1,grade,unit:null,settings:{large:false,contrast:false,ruby:true,slowSpeech:false},attempts:[],resume:null});
  for(let day=1;day<=expected.length;day++){
   // Inject a local noon into app.js only. Leave the global clock untouched.
   const now=new Date(2027,0,day,12).getTime();
   class DeskDate extends Date {constructor(...args){super(...(args.length?args:[now]));}static now(){return now;}}
   const page=boot({[KEY]:raw},DeskDate);
   assert(page.body.classes.has('eb-desk'));
   const id=text(page.html).match(/(?:今日の事件|きょうの 事件)\s*｜\s*CASE (\d+)/)?.[1];
   assert(id,band+' day '+day);
   const key='CF'+id;
   assert(!seen.has(key),'duplicate '+key);
   assertNeutral(page.html,D.resolve(P,key).p.segments.length,'desk '+key);
   visited.add(key);seen.add(key);
  }
  assert.deepEqual(visited,new Set(expected),band);
 }
 assert.deepEqual(seen,new Set(D.cases.filter(c=>!D.resolve(P,c.id).p.sources).map(c=>c.id)));
});

function assertRetryDOM(b,step){
 const h=b.html;assert(h.includes('data-recheck-step="'+step+'"'));
 assert.doesNotMatch(h,/eb-target-a|is-glow|eb-row-glow|eb-dropped|eb-thread|data-verdict=|eb-detail|cf-result|eb-card|data-example|data-discovery-evidence/);
 assert(acts(h).includes('caseModel'));assert(!h.includes('eb-cue'));
 if(step===1)assert(!h.includes('eb-recheck-hint'));
}
test('rc85: all 57 incident questions hide model markup in both retry stages',()=>{
 const b=boot(),D=b.g.DokkaiCaseFiles,P=b.g.PASSAGES;let count=0;
 const suppressed=new Set(['S13-T02-Q3', 'S13-T01-Q2', 'S13-T01-Q3', 'S13-T03-Q1', 'S13-T03-Q3', 'S13-T47-Q1', 'S13-T47-Q2', 'S13-T52-Q2', 'S13-T52-Q3', 'S13-T11-Q1', 'S13-T02-Q2', 'S13-T04-Q1', 'S13-T50-Q2', 'S13-T50-Q3', 'S13-T51-Q3', 'S13-T15-Q3', 'S13-T12-Q3', 'S13-T67-Q1', 'S13-T67-Q2', 'S13-T67-Q3', 'S13-T38-Q1', 'S13-T78-Q2', 'S13-T78-Q3']),seenSuppressed=new Set(),seenShown=new Set();
 for(const c of D.cases){b.click('teacherHome');b.click('caseTeacher');b.click('caseLevel:all');b.click('caseOpen:'+c.id);
  const x=D.resolve(P,c.id);for(const q of x.items){
   const own=q.evidence[0],extra=x.p.segments.find(s=>!own.includes(s.id)),wrong=(q.correct+1)%q.options.length;
   for(const id of own)b.click('caseClue:'+id);if(extra)b.click('caseClue:'+extra.id);b.click('caseNext');b.click('caseAnswer:'+wrong);b.click('caseCheck');assertRetryDOM(b,1);
   if(acts(b.html).includes('caseNext'))b.click('caseNext');b.click('caseAnswer:'+((wrong+1)%q.options.length===q.correct?(wrong+2)%q.options.length:(wrong+1)%q.options.length));b.click('caseCheck');assertRetryDOM(b,2);
   if(suppressed.has(q.id)){assert(!b.html.includes('eb-recheck-hint'),q.id+' suppressed');seenSuppressed.add(q.id);}
   else {assert(b.html.includes('eb-recheck-hint'),q.id+' shown');seenShown.add(q.id);}
   b.click('caseModel');assert(b.html.includes('eb-target-a'));b.click('caseAdvance');count++;
  }
 }
 assert.equal(count,57);assert.deepEqual(seenSuppressed,suppressed);assert.equal(seenShown.size,34);
});
test('rc85: desk extra can be deselected and self-corrected without rewriting original report',()=>{
 const b=boot(),D=b.g.DokkaiCaseFiles,x=D.resolve(b.g.PASSAGES,'CF01'),q=x.items[0];b.click('caseClue:s1');b.click('caseClue:s2');b.click('caseNext');b.click('caseAnswer:'+q.correct);b.click('caseCheck');assertRetryDOM(b,1);
 assert(!acts(b.html).includes('caseNext'));assert.match(b.html,/data-act="caseCheck"[^>]*disabled/);
 b.click('caseCheck');assertRetryDOM(b,1);b.click('caseClue:s2');b.click('caseCheck');assert(b.html.includes('自分で直せた'));assert(!b.html.includes('is-glow'));assert(!b.html.includes('eb-retrace'));b.click('caseAdvance');for(const q of x.items.slice(1))solve(b,q);
 assert(b.html.includes('自分で直せた'));assert(text(b.html).includes('根拠：必要な根拠あり・追加あり'));assert(text(b.html).includes('2 / 3'));
 b.click('caseReview:'+q.id);b.click('caseClue:s2');b.click('caseNext');b.click('caseAnswer:'+q.correct);b.click('caseCheck');assertRetryDOM(b,1);b.click('caseClue:s2');b.click('caseClue:s1');b.click('caseCheck');assert(b.html.includes('自分で直せた'));b.click('caseAdvance');assert(b.html.includes('cf-review-latest'));assert(text(b.html).includes('根拠：必要な根拠あり・追加あり'));
});

test('rc85: latest single-question review distinguishes the first submission and self-correction',()=>{
 const b=boot(),D=b.g.DokkaiCaseFiles,x=D.resolve(b.g.PASSAGES,'CF01'),q=x.items[0];
 b.click('caseClue:s2');b.click('caseNext');b.click('caseAnswer:'+q.correct);b.click('caseCheck');b.click('caseModel');b.click('caseAdvance');for(const item of x.items.slice(1))solve(b,item);
 const latest=()=>{const m=b.html.match(/<p class="cf-review-latest">([\s\S]*?)<\/p>/);assert(m);assert(m[1].includes('解き直しの最初の結果'));return text(m[1]);};
 const wrong=()=>{b.click('caseReview:'+q.id);b.click('caseClue:s2');b.click('caseNext');b.click('caseAnswer:'+q.correct);b.click('caseCheck');assertRetryDOM(b,1);};
 wrong();b.click('caseClue:s2');b.click('caseClue:s1');b.click('caseCheck');b.click('caseAdvance');assert(latest().includes('自分で直せた'));assert(latest().includes('根拠を見直そう'));
 wrong();b.click('caseModel');b.click('caseAdvance');assert(!latest().includes('自分で直せた'));
 b.click('caseReview:'+q.id);solve(b,q);assert(!latest().includes('自分で直せた'));
});

const CASE_KEY='manabitane.s13.dokkai.cases.v1',LOGIC_KEY='manabitane.logic-roadmap.preview.v1';
const questions=(b,id)=>b.g.DokkaiCaseFiles.resolve(b.g.PASSAGES,id).items;
function finishCase(b,id){for(const q of questions(b,id))solve(b,q);}
function fixAnswer(b,q){
 for(const id of q.evidence[0])b.click('caseClue:'+id);
 b.click('caseNext');b.click('caseAnswer:'+((q.correct+1)%q.options.length));b.click('caseCheck');assertRetryDOM(b,1);
 b.click('caseAnswer:'+q.correct);b.click('caseCheck');assert(b.html.includes('自分で直せた'));
}
test('rc86 completed report, shelf, corrections and review survive reload, never intermediate work',()=>{
 const b=boot({[LOGIC_KEY]:'unchanged'}),[first,...rest]=questions(b,'CF01');
 assert.equal(b.storage[CASE_KEY],undefined);fixAnswer(b,first);assert.equal(b.storage[CASE_KEY],undefined);
 b.click('caseAdvance');for(const q of rest)solve(b,q);
 const saved=JSON.parse(b.storage[CASE_KEY]);assert.deepEqual(Object.keys(saved).sort(),['cfHistory','cfStoryProgress','version']);
 const report=saved.cfHistory[0];assert.deepEqual(report.selfCorrected,[first.id]);assert.equal(report.results[0].correct,false);assert.deepEqual(report.results[0].selected,first.evidence[0]);
 const page=boot(b.storage);page.click('caseHome');page.click('caseReport:CF01');assert(page.html.includes('自分で直せた'));
 page.click('caseReview:'+first.id);fixAnswer(page,first);
 const after=JSON.parse(page.storage[CASE_KEY]).cfHistory[0];assert.deepEqual(after.results,report.results);assert.deepEqual(after.selfCorrected,report.selfCorrected);assert.equal(after.reviews[0].selfCorrected,true);assert.equal(after.reviews[0].correct,false);
 const again=boot(page.storage);again.click('caseHome');again.click('caseReport:CF01');assert.match(again.html,/cf-review-latest[^]*?自分で直せた/);
 again.click('notebook');assert(again.html.includes('data-shelf="CF01"'));assert.equal(again.storage[LOGIC_KEY],'unchanged');assert.equal(again.storage[KEY],undefined);
});
test('rc86 saved chapters and daily desk use separate session flags, grade and next case',()=>{
 const b=boot();b.click('moreHome');b.click('caseStoryHome');b.click('caseStoryMap:ST01');b.click('caseStoryOpen:CF01');finishCase(b,'CF01');
 assert.deepEqual(JSON.parse(b.storage[CASE_KEY]).cfStoryProgress,[{id:'ST01',completed:['CF01']}]);
 const D=b.g.DokkaiCaseFiles,P=b.g.PASSAGES;
 const day=Array.from({length:5},(_,i)=>new Date(2027,0,i+1,12)).find(d=>D.today(P,'novice',d)!=='CF01');
 class Clock extends Date{constructor(...args){super(...(args.length?args:[day.getTime()]));}}
 const page=boot(b.storage,Clock);assert(text(page.html).includes('きょうの 事件'));assert(text(page.html).includes(D.resolve(P,D.today(P,'novice',day)).c.title));assert(!page.html.includes('eb-cue'));
 page.click('teacherHome');page.click('grade:6');page.click('home');assert(text(page.html).includes(D.resolve(P,D.today(P,'master',day)).c.title));
 page.click('moreHome');page.click('caseStoryHome');page.click('caseStoryMap:ST01');assert.equal((page.html.match(/data-done="true"/g)||[]).length,1);
 const next=boot(b.storage);next.click('caseHome');next.click('caseOpen:CF19');finishCase(next,'CF19');next.click('caseNextCase');assert(!text(next.html).includes(D.resolve(P,'CF01').c.title));
});
test('rc86 invalid root and inaccessible storage stay protected, valid rows remain usable',()=>{
 for(const raw of ['{','null','{}','{"version":2,"cfHistory":[],"cfStoryProgress":[]}','{"version":1,"cfHistory":{},"cfStoryProgress":[]}']){
  const b=boot({[CASE_KEY]:raw});finishCase(b,'CF01');assert(b.html.includes('cf-report'));assert(b.html.includes('調査記録を保存できません'));assert.equal(b.storage[CASE_KEY],raw);
 }
 const b=boot();finishCase(b,'CF01');const saved=JSON.parse(b.storage[CASE_KEY]);
 const bad=[null,{id:'CF99',future:true},{id:'CF02',results:[]}];saved.cfHistory.push(...bad);saved.cfStoryProgress.push({id:'ST01',completed:['CF99']});
 const p=boot({[CASE_KEY]:JSON.stringify(saved)});p.click('caseHome');assert(acts(p.html).includes('caseReport:CF01'));assert(!acts(p.html).includes('caseReport:CF02'));
 p.click('caseOpen:CF08');finishCase(p,'CF08');const merged=JSON.parse(p.storage[CASE_KEY]);assert.deepEqual(merged.cfHistory.slice(1,4),bad);assert.deepEqual(merged.cfStoryProgress,saved.cfStoryProgress);
 p.click('caseHome');p.click('caseOpen:CF02');finishCase(p,'CF02');assert.deepEqual(JSON.parse(p.storage[CASE_KEY]),merged);
 const quota=boot(b.storage);Object.freeze(quota.storage);quota.click('caseHome');quota.click('caseOpen:CF08');finishCase(quota,'CF08');assert(quota.html.includes('cf-report'));assert(quota.html.includes('調査記録を保存できません'));assert.equal(quota.storage[CASE_KEY],b.storage[CASE_KEY]);
});
test('rc86 rereads other tab before writing and keeps latest report per case',()=>{
 const a=boot(),b=boot();finishCase(a,'CF01');b.storage[CASE_KEY]=a.storage[CASE_KEY];b.click('caseHome');b.click('caseOpen:CF08');finishCase(b,'CF08');
 assert.deepEqual(JSON.parse(b.storage[CASE_KEY]).cfHistory.map(r=>r.id),['CF01','CF08']);
 b.click('caseHome');b.click('caseOpen:CF08');finishCase(b,'CF08');assert.equal(JSON.parse(b.storage[CASE_KEY]).cfHistory.length,2);
});
test('rc86 explicit clear includes cases even for protected study data, cancel leaves both intact',()=>{
 const seed=boot();finishCase(seed,'CF01');
 for(const locked of [true,false]){
  const data={...seed.storage,[LOGIC_KEY]:'keep'};if(locked)data[KEY]='{bad';
  const b=boot(data);b.els['#settings'].onclick();assert(b.html.includes('バックアップに含まれず'));
  try{
   globalThis.confirm=msg=>{assert(msg.includes('事件の調査記録'));return false;};b.click('clear');assert.deepEqual(b.storage,data);
   globalThis.confirm=()=>true;b.click('clear');assert.equal(b.storage[CASE_KEY],undefined);assert.equal(b.storage[LOGIC_KEY],'keep');assert.deepEqual(JSON.parse(b.storage[KEY]).attempts,[]);
   b.click('caseHome');assert(!acts(b.html).includes('caseReport:CF01'));
  }finally{delete globalThis.confirm;}
 }
});
