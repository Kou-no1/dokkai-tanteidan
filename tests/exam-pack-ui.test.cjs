const assert=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),path=require('node:path');
function boot(saved){const src=n=>fs.readFileSync(path.join(__dirname,'..',n),'utf8'),g={};for(const n of Array.from(src('index.html').matchAll(/<script src="([^"]+)"/g),m=>m[1]).filter(n=>n!=='app.js'))new Function('globalThis',src(n))(g);
const els={},events={},storage=saved?{...saved}:{},focusable={focus(){}};let html='',jumped=[],focused=[],printed=0,code='',errorText='';const main={get innerHTML(){return html},set innerHTML(v){html=v},querySelector(s){if(s==='#study-code-input')return {value:code};if(s==='#study-code-error')return {set textContent(v){errorText=v},get textContent(){return errorText}};if(s==='#question-work'&&!html.includes('id="question-work"'))return null;if(s==='#speechStatus'||s==='[data-act="stopSpeech"]')return null;if(s==='#question-work'||s.startsWith('#long-')||s.startsWith('#apt-'))return {focus(){focused.push(s)},scrollIntoView(){jumped.push(s)}};return focusable},querySelectorAll(){return []},focus(){},addEventListener(k,fn){events[k]=fn}};
const document={querySelector(s){return s==='#main'?main:(els[s]??={textContent:'',addEventListener(){}})},documentElement:{classList:{toggle(){}}},body:{classList:{toggle(){}}}};
const window={scrollTo(){},addEventListener(){},print(){printed++}};const localStorage={getItem:k=>storage[k]??null,setItem:(k,v)=>storage[k]=v};
new Function('globalThis','PASSAGES','Engine','Curriculum','ReadingAid','ChoiceLab','LongRead','Aptitude','InfoLab','PrintStudio','document','window','localStorage','navigator','location',src('app.js'))(g,g.PASSAGES,g.Engine,g.Curriculum,g.ReadingAid,g.ChoiceLab,g.LongRead,g.Aptitude,g.InfoLab,g.PrintStudio,document,window,localStorage,{}, {protocol:'file:'});
return {g,storage,jumped,focused,get errorText(){return errorText},lookup(v){code=v;events.submit({target:{id:'study-code-form'},preventDefault(){}})},type(id,value){events.input({target:{id,value}})},get printed(){return printed},get html(){return html},click(a){events.click({target:{closest:()=>({dataset:{act:a},disabled:false})}})},get state(){return JSON.parse(storage[g.Engine.KEY]||JSON.stringify(g.Engine.fresh()))}};}



test('every pack opens through its visible button and routes to all three chapters, print and guide',()=>{
 const b=boot();b.click('exam');b.click('courseExam');b.click('examPackHome');assert.equal((b.html.match(/class="card ep-card"/g)||[]).length,3);
 for(const x of b.g.ExamPacks.packs){
  const t=b.g.ExamPacks.track(b.g.PASSAGES,x.id);assert(b.html.includes('data-act="courseDetail:'+x.id+'"'));b.click('courseDetail:'+x.id);assert(b.html.includes('course-summary'));assert(b.html.includes(x.name));assert.equal((b.html.match(/data-act="trackStart:/g)||[]).length,18);assert(t.passages.every(p=>b.html.includes(p.title)));
  b.click('epPrintOpen:'+x.id);assert(b.html.includes('data-ep-kind="problem"'));assert.equal((b.html.match(/data-ep-chapter=/g)||[]).length,3);b.click('epKind:answer');assert(b.html.includes('data-ep-kind="answer"'));b.click('epKind:guide');assert(b.html.includes('data-ep-kind="guide"'));assert(!b.html.includes('data-ep-chapter='));b.click('courseDetail:'+x.id);assert(b.html.includes('course-summary'));b.click('examPackHome');
 }
 assert.equal(b.state.attempts.length,0);
});
test('pack question result returns to pack, shared attempt count and full-width ID lookup work',()=>{
 const b=boot();b.click('studyCode');b.lookup(' Ｓ１３－ＥＰ０１ ');assert(b.html.includes('course-summary'));const t=b.g.ExamPacks.track(b.g.PASSAGES,'EP01'),q=t.items[0].q;
 b.click('trackStart:'+q.id);assert.equal(b.state.resume.qid,q.id);for(const sid of q.evidence[0])b.click('seg:'+sid);b.click('next');b.click('choice:'+q.correct);b.click('next');b.click('finish:self');
 assert.equal(b.state.attempts.length,1);assert(b.html.includes('data-act="courseDetail:EP01"'));assert(b.html.includes('data-act="trackStart:'+t.items[1].q.id+'"'));
 b.click('courseDetail:EP01');assert(b.html.includes('1 / 17問'));assert.equal(b.state.attempts.length,1);
 b.click('courseDetail:unknown');assert(b.html.includes('course-summary'));
});
