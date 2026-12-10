/* Local-only Chromium acceptance check. Run with Node 22 and Playwright. No user data. */
const assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs'),path=require('node:path'),os=require('node:os'),{execFileSync}=require('node:child_process');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'..'),output=process.env.S13_QA_OUTPUT?path.resolve(process.env.S13_QA_OUTPUT):fs.mkdtempSync(path.join(os.tmpdir(),'s13-qa-'));fs.mkdirSync(output,{recursive:true});
const MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.png':'image/png','.webmanifest':'application/manifest+json; charset=utf-8'};
const server=http.createServer((req,res)=>{try{const u=new URL(req.url,'http://localhost');if(!u.pathname.startsWith('/app/')){res.writeHead(404).end();return;}const rel=decodeURIComponent(u.pathname.slice(5))||'index.html';if(!/^(?:[a-z0-9-]+\.(?:html|js|css|png|webmanifest))$/i.test(rel)){res.writeHead(404).end();return;}const file=path.join(root,rel);if(!fs.existsSync(file)){res.writeHead(404).end();return;}res.writeHead(200,{'Content-Type':MIME[path.extname(file)]||'application/octet-stream','Cache-Control':'no-cache'});fs.createReadStream(file).pipe(res);}catch{res.writeHead(400).end();}});
const click=async(page,action)=>{const b=page.locator('button[data-act="'+action+'"]').first();if(await b.count()){await b.click();return;}if(action.startsWith('q:')){await page.locator('#home').click();await page.locator('button[data-act="studyCode"]').click();await page.locator('#study-code-input').fill(action.slice(2));await page.locator('#study-code-input').press('Enter');return;}throw Error('Missing action: '+action);};
const visible=async(page,s)=>assert(await page.locator(s).first().isVisible(),s+' not visible');
async function fits(page,label){const size=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,width:innerWidth}));assert(size.scroll<=size.width+1,label+' overflow '+JSON.stringify(size));}
async function home(page){await page.locator('#home').click();await visible(page,'main h1');}
async function evidence(page,id,segments){await click(page,'q:'+id);for(const s of segments)await click(page,'seg:'+s);await click(page,'next');}
async function printCheck(page,id,kind){
 await home(page);await click(page,'printStudio');await click(page,'printOpen:'+id);
 if(kind==='answer')await click(page,'printKind:answer');
 await visible(page,'[data-sheet-kind="'+kind+'"]');assert.equal(await page.locator('[data-sheet-kind]').count(),1);
 if(kind==='problem'){assert.equal(await page.locator('.ws-correct,.ws-evidence').count(),0);}
 else{assert.equal(await page.locator('.ws-name').count(),0);}
 await fits(page,id+' '+kind);
 const file=path.join(output,id+'-'+kind+'.pdf');
 const pdf=await page.pdf({path:file,preferCSSPageSize:true,printBackground:true,displayHeaderFooter:false});
 assert(pdf.length>1024&&pdf.subarray(0,4).toString()==='%PDF',file);
 const meta=execFileSync('pdfinfo',[file],{encoding:'utf8'});
 const m=meta.match(/Pages:\s+(\d+)/);assert(m&&Number(m[1])>0,meta);
 const size=meta.match(/Page size:\s+([\d.]+)\s+x\s+([\d.]+)\s+pts/);assert(size&&Math.abs(+size[1]-595.28)<3&&Math.abs(+size[2]-841.89)<3,'A4 portrait '+meta);
 const txt=execFileSync('pdftotext',['-layout',file,'-'],{encoding:'utf8'});assert(txt.includes(id),id+' missing printed identifier');
 return {id,kind,pages:Number(m[1]),bytes:pdf.length};
}
(async()=>{let browser;
 try{
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));const base='http://127.0.0.1:'+server.address().port+'/app/';
  browser=await chromium.launch({headless:true});const errors=[],context=await browser.newContext({viewport:{width:390,height:844}}),page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));
  await page.goto(base);await visible(page,'main h1');const ids=await page.evaluate(()=>PASSAGES.map(p=>p.id));assert.equal(ids.length,61);assert.equal(await page.evaluate(()=>PASSAGES.flatMap(p=>p.questions).length),204);
  for(const width of [360,390,768,1280]){
   await page.setViewportSize({width,height:850});await home(page);await fits(page,'home '+width);
   for(let n=1;n<=6;n++){await click(page,'grade:'+n);await fits(page,'grade '+n+' '+width);assert(!(await page.locator('main').innerText()).includes('0/0問'));await home(page);}
   await click(page,'skillreport');await click(page,'mapGrade:1');await visible(page,'.learning-summary');await visible(page,'.learning-plan');await fits(page,'learning profile '+width);await home(page);
   await click(page,'courseHome');await click(page,'courseGrade:3');await fits(page,'course map '+width);await click(page,'courseDetail:g3-1');await visible(page,'.course-summary');await fits(page,'course detail '+width);await home(page);
   await click(page,'techMap');await click(page,'techGrade:3');await fits(page,'technique map '+width);await home(page);await click(page,'adult');await click(page,'familyProgress');await click(page,'familyGrade:3');await fits(page,'family progress '+width);await home(page);
   await click(page,'q:S13-T01-Q1');await fits(page,'short '+width);await home(page);
   await click(page,'q:S13-T43-Q1');await fits(page,'low-grade '+width);await visible(page,'.low-guide');await home(page);
   await click(page,'vocabHome');await fits(page,'vocabulary '+width);await click(page,'vocabGrade:3');await click(page,'q:S13-T47-Q1');assert.equal(await page.locator('.vocab-result').count(),0);await fits(page,'context-word '+width);await home(page);
   await click(page,'q:S13-T31-Q3');await fits(page,'long '+width);await home(page);
   await click(page,'q:S13-T55-Q6');await fits(page,'advanced-long '+width);await click(page,'seg:s2');await click(page,'next');await visible(page,'.outline-panel');await fits(page,'advanced-writing '+width);await home(page);
   await click(page,'q:S13-T32-Q4');await fits(page,'aptitude '+width);await home(page);
   await click(page,'aptitude');await click(page,'aptFocus:science');await fits(page,'aptitude filter '+width);await click(page,'aptFocus:advanced');await click(page,'aptList:S13-T60');await click(page,'q:S13-T60-Q5');await fits(page,'advanced aptitude '+width);await click(page,'seg:s5');await click(page,'next');await visible(page,'.outline-panel');await fits(page,'advanced aptitude writing '+width);await home(page);
   await click(page,'q:S13-T38-Q2');await fits(page,'info '+width);await home(page);
   await click(page,'printStudio');await click(page,'printOpen:S13-T38');await fits(page,'worksheet '+width);await home(page);
  }
  await click(page,'vocabHome');await click(page,'q:S13-T47-Q1');await click(page,'seg:s3');await click(page,'next');await click(page,'choice:1');await click(page,'next');await click(page,'finish:self');await visible(page,'.vocab-result');assert((await page.locator('.vocab-result').innerText()).includes('別の場面で使うと'));await fits(page,'vocabulary result');await home(page);
  await click(page,'q:S13-T55-Q6');await click(page,'seg:s2');await click(page,'seg:s7');await click(page,'seg:s8');await click(page,'seg:s9');await click(page,'next');await page.locator('#outline-0').fill('構成テスト用メモ');await page.locator('#reasonText').fill('記述テスト用の文章');await click(page,'back');await click(page,'next');assert.equal(await page.locator('#outline-0').inputValue(),'構成テスト用メモ');assert.equal(await page.locator('#reasonText').inputValue(),'記述テスト用の文章');assert(!(await page.evaluate(()=>localStorage.getItem(Engine.KEY))).includes('構成テスト用メモ'));await click(page,'finish:self');await visible(page,'.outline-review');await visible(page,'.long-map');assert(!(await page.evaluate(()=>localStorage.getItem(Engine.KEY))).includes('記述テスト用の文章'));await fits(page,'advanced-writing result');await home(page);
  await click(page,'q:S13-T60-Q5');for(const s of ['s5','s6','s7'])await click(page,'seg:'+s);await click(page,'next');await page.locator('#outline-0').fill('色紙3袋、封筒3袋');await page.locator('#reasonText').fill('テスト用記述');await click(page,'finish:self');await visible(page,'.outline-review');assert(!(await page.evaluate(()=>localStorage.getItem(Engine.KEY))).includes('テスト用記述'));await fits(page,'advanced aptitude result');await home(page);
  await click(page,'skillreport');await click(page,'mapGrade:1');const planId=await page.locator('.learning-plan [data-act^="mapStart:"]').first().getAttribute('data-act');assert(planId);await click(page,planId);const check=await page.evaluate(()=>{const s=JSON.parse(localStorage.getItem(Engine.KEY));const x=Engine.indexOf(PASSAGES,s.resume.qid);return {selected:x.q.evidence[0],answer:x.q.correct};});for(const s of check.selected)await click(page,'seg:'+s);await click(page,'next');await click(page,'choice:'+check.answer);await click(page,'next');await click(page,'finish:self');await visible(page,'[data-act="mapGrade:1"]');await click(page,'mapGrade:1');await visible(page,'.learning-summary');assert((await page.locator('.learning-summary').innerText()).includes('1/18'));await fits(page,'learning profile after practice');await home(page);
  await click(page,'courseHome');await click(page,'courseGrade:2');await click(page,'courseDetail:g2-1');const trackId=await page.locator('.course-summary [data-act^="trackStart:"]').first().getAttribute('data-act');assert(trackId);await click(page,trackId);const trackCheck=await page.evaluate(()=>{const s=JSON.parse(localStorage.getItem(Engine.KEY));const x=Engine.indexOf(PASSAGES,s.resume.qid);return {selected:x.q.evidence[0],answer:x.q.correct};});for(const s of trackCheck.selected)await click(page,'seg:'+s);await click(page,'next');await click(page,'choice:'+trackCheck.answer);await click(page,'next');await click(page,'finish:self');await visible(page,'[data-act="courseDetail:g2-1"]');await click(page,'courseDetail:g2-1');assert((await page.locator('.course-summary').innerText()).includes('1 / 7問'));await home(page);await click(page,'adult');await click(page,'familyProgress');await click(page,'familyGrade:2');assert((await page.locator('.family-summary').innerText()).includes('1 / 22問'));await fits(page,'family progress after practice');await home(page);
  await click(page,'studyCode');await page.locator('#study-code-input').fill(' Ｓ１３－Ｔ３１－Ｑ３ ');await page.locator('#study-code-input').press('Enter');assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem(Engine.KEY)).resume.qid),'S13-T31-Q3');
  await click(page,'seg:s7');await click(page,'next');assert.equal(await page.evaluate(()=>document.activeElement?.id),'long-question');
  await home(page);await page.evaluate(()=>localStorage.setItem(Engine.KEY,'{bad'));await page.reload();await visible(page,'.warning');await click(page,'grade:4');assert.equal(await page.evaluate(()=>localStorage.getItem(Engine.KEY)),'{bad');await page.locator('#settings').click();await visible(page,'[data-act="exportRaw"]');
  await page.evaluate(()=>localStorage.removeItem(Engine.KEY));await page.reload();await visible(page,'main h1');
  await page.evaluate(()=>navigator.serviceWorker.ready);await page.waitForFunction(()=>!!navigator.serviceWorker.controller,{},{timeout:20000});await context.setOffline(true);
  await page.goto(base+'?offline=1');await visible(page,'main h1');await click(page,'q:S13-T01-Q1');await visible(page,'[data-act="seg:s1"]');await context.setOffline(false);
  await page.setViewportSize({width:1280,height:900});
  const prints=[];for(const id of ids){for(const kind of ['problem','answer'])prints.push(await printCheck(page,id,kind));}
  assert.equal(prints.length,122);assert.deepEqual(errors,[]);
  const report={widths:[360,390,768,1280],grades:6,cases:ids.length,questions:204,printDocuments:prints.length,pages:prints.reduce((n,p)=>n+p.pages,0),offline:true,storageProtection:true,studyCode:true,pageErrors:errors,prints,visualReview:'not performed by this script'};
  console.log(JSON.stringify(report,null,2));fs.writeFileSync(path.join(output,'report.json'),JSON.stringify(report,null,2));console.log('Chromium acceptance and A4 structure checks passed. Output:',output);await context.close();
 }finally{if(browser)await browser.close();await new Promise(resolve=>server.close(resolve));}
})().catch(e=>{console.error(e);process.exitCode=1;});
