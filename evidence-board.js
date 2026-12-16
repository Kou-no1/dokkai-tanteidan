/* S13 v3 evidence board ("探して推理" core). Page-session only: no storage, no answer before submission.
   Input : segments (本文), question (問い), selected ids, and after submission the evidence() result
           together with the closest evidence example from DokkaiDiscovery.compare().
   Output: the list of traced sentences and the board view (cards, threads, glowing sentences, one-line result).
   The DOM helpers at the bottom are optional and only run in a browser. */
(function(g){'use strict';
const VERDICTS=['exact','extra','partial','missing'];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ids=segments=>(Array.isArray(segments)?segments:[]).map(s=>s?.id).filter(id=>typeof id==='string');
// Trace or un-trace one sentence. Selection order is kept so a new card lands at the end of the board.
function toggle(segments,selected,id){const known=ids(segments),own=(Array.isArray(selected)?selected:[]).filter(x=>known.includes(x));if(!known.includes(id))return own;return own.includes(id)?own.filter(x=>x!==id):[...own,id];}
// Mode for one stroke: the first sentence decides whether the stroke draws or erases.
function strokeMode(selected,id){return (Array.isArray(selected)?selected:[]).includes(id)?'remove':'add';}
function cards(segments,selected){const list=Array.isArray(segments)?segments:[];return (Array.isArray(selected)?selected:[]).map(id=>list.find(s=>s?.id===id)).filter(Boolean).map(s=>({id:s.id,text:s.text}));}
// First one or two sentences of an existing explanation (「わかった！」).
function brief(text,max=2){const parts=String(text??'').match(/[^。！？!?]+[。！？!?]?/g)||[];return parts.slice(0,max).join('').trim();}
const LINES={
 low:{exact:'つながった！',exactOnly:'てがかりは つながった',fixed:'なおして つながった',extra:'よけいな カードが あったね',partial:n=>n===1?'あと 1つ！':'あと '+n+'つ！',missing:'ひかる 文を なぞろう',done:'つながった！'},
 high:{exact:'つながった！',exactOnly:'根拠はつながった',fixed:'直してつながった',extra:'余分なカードがあったね',partial:n=>n===1?'あと1つ！':'あと'+n+'つ！',missing:'光る文をなぞろう',done:'つながった！'}
};
function line(verdict,missing,low){const t=LINES[low?'low':'high'],v=t[verdict];return typeof v==='function'?v(Math.max(1,missing)):v||'';}
// Closest evidence example, ordered exactly as the existing 「今回の発見」 (DokkaiDiscovery.compare): exact first,
// then any fully covered example, otherwise the nearest partial example.
function closest(segments,question,selected){const order=new Map((Array.isArray(segments)?segments:[]).map((s,i)=>[s.id,i])),own=[...new Set(Array.isArray(selected)?selected:[])].filter(id=>order.has(id)).sort((a,b)=>order.get(a)-order.get(b)),sets=(Array.isArray(question?.evidence)?question.evidence:[]).filter(x=>Array.isArray(x)&&x.length);
 const rows=sets.map((ids,index)=>{const example=[...new Set(ids)].sort((a,b)=>(order.get(a)??Infinity)-(order.get(b)??Infinity));return {index,example,shared:example.filter(id=>own.includes(id)),missing:example.filter(id=>!own.includes(id)),additional:own.filter(id=>!example.includes(id))};});
 rows.sort((a,b)=>Number(b.missing.length===0)-Number(a.missing.length===0)||Number(b.shared.length>0)-Number(a.shared.length>0)||(a.missing.length+a.additional.length)-(b.missing.length+b.additional.length)||b.shared.length-a.shared.length||a.index-b.index);
 return rows[0]||null;}
/* Board view.
   outcome (after submission only): {evidence:'exact'|'extra'|'partial'|'missing', answer:boolean, best:{example,shared,missing,additional}}
   retraced: sentences traced again after a partial/missing result (practice only; the recorded result never changes). */
function view({segments,question,selected=[],phase='evidence',outcome=null,retraced=[],low=false,answerText='',pickedText=''}={}){
 const own=cards(segments,selected),submitted=phase==='result'&&!!outcome&&VERDICTS.includes(outcome.evidence);
 const base={phase,submitted,prompt:String(question?.prompt??''),cards:own.map(c=>({...c,state:'picked'})),threads:[],glow:[],retrace:false,answer:null,picked:null,answerOk:null,float:false,verdict:null,line:'',complete:false,fixed:false};
 if(!submitted)return base; // Before submission: no evidence ids beyond the child's own and no answer.
 const best=outcome.best||closest(segments,question,selected)||{example:[],shared:[],missing:[],additional:[]},v=outcome.evidence;
 let linked=[],dropped=[],glow=[];
 if(v==='exact')linked=own.map(c=>c.id);
 if(v==='extra'){linked=best.shared.slice();dropped=own.map(c=>c.id).filter(id=>!linked.includes(id));}
 if(v==='partial'){linked=best.shared.slice();dropped=own.map(c=>c.id).filter(id=>!linked.includes(id));glow=best.missing.slice();}
 if(v==='missing'){dropped=own.map(c=>c.id);glow=(best.example||[]).slice();}
 const again=(Array.isArray(retraced)?retraced:[]).filter(id=>glow.includes(id)&&!own.some(c=>c.id===id));
 const extraCards=cards(segments,again).map(c=>({...c,state:'linked',retraced:true}));
 linked=[...linked,...again];glow=glow.filter(id=>!again.includes(id));
 const complete=v==='exact'||v==='extra'||((v==='partial'||v==='missing')&&glow.length===0),fixed=(v==='partial'||v==='missing')&&complete,answerOk=outcome.answer===true;
 // Success wording only when the child's own evidence AND answer matched; a sentence fixed after the reveal says so.
 const t=LINES[low?'low':'high'],text=fixed?t.fixed:v==='exact'?(answerOk?t.exact:t.exactOnly):line(v,glow.length,low);
 return {...base,
  cards:[...own.map(c=>({...c,state:linked.includes(c.id)?'linked':dropped.includes(c.id)?'dropped':'picked'})),...extraCards],
  threads:linked,glow,retrace:(v==='partial'||v==='missing')&&glow.length>0,
  answer:String(answerText??''),picked:answerOk?null:String(pickedText??'')||null,answerOk,float:v==='exact'&&answerOk,verdict:v,complete,fixed,line:text};
}
// A sentence traced in the result phase only counts when it is one of the glowing ones.
function retrace(board,retraced,id){if(!board?.retrace||!board.glow.includes(id))return Array.isArray(retraced)?retraced:[];const list=Array.isArray(retraced)?retraced:[];return list.includes(id)?list:[...list,id];}
// Markup for the board strip. Text is passed through render (ruby) by the caller.
function html(b,render=esc,opt={}){
 const low=!!opt.low,label='てがかりボード',empty=low?'なぞった 文が ここに あつまる':'線を引いた文がここに集まる';
 const card=c=>'<li class="eb-card" data-card="'+esc(c.id)+'" data-state="'+esc(c.state)+'"'+(c.retraced?' data-retraced="true"':'')+'><span class="eb-card-no" aria-hidden="true">'+esc(c.id.slice(1))+'</span><span class="eb-card-text">'+render(c.text)+'</span>'+(c.retraced?'<span class="eb-card-tag">'+(low?'なおした':'直した')+'</span>':'')+(c.state==='dropped'?'<span class="sr-only">（はずれた カード）</span>':c.state==='linked'&&!c.retraced?'<span class="sr-only">（つながった カード）</span>':'')+'</li>';
 const kept=b.cards.filter(c=>c.state!=='dropped'),dropped=b.cards.filter(c=>c.state==='dropped');
 return '<section class="eb-board" aria-label="'+label+'" data-phase="'+esc(b.phase)+'"'+(b.verdict?' data-verdict="'+esc(b.verdict)+'"':'')+' data-complete="'+(b.complete?'true':'false')+'" data-fixed="'+(b.fixed?'true':'false')+'"'+(b.answerOk===null?'':' data-answer="'+(b.answerOk?'match':'review')+'"')+'>'
  +'<h2 class="sr-only">'+label+'</h2>'
  +(kept.length?'<ol class="eb-cards" aria-label="'+(low?'あつめた しょうこ':'集めた証拠')+'">'+kept.map(card).join('')+'</ol>':b.submitted?'':'<p class="eb-empty">'+esc(empty)+'</p>')
  +'<svg class="eb-threads" aria-hidden="true" focusable="false"></svg>'
  +'<div class="eb-target'+(b.answer!==null?' is-answered':'')+(b.float?' is-float':'')+'" data-threads="'+esc(b.threads.join(' '))+'"><span class="eb-target-q"><span class="eb-target-mark" aria-hidden="true">？</span>'+render(b.prompt)+'</span>'
  +(b.answer!==null?'<span class="eb-target-a"><span class="eb-target-mark" aria-hidden="true">！</span><span class="eb-target-label">'+(low?'こたえ':'答え')+'</span>'+render(b.answer)+'</span>':'')
  +(b.picked?'<span class="eb-target-picked"><span class="eb-target-label">'+(low?'えらんだ':'選んだ')+'</span>'+render(b.picked)+'</span>':'')+'</div>'
  +(dropped.length?'<div class="eb-dropped"><p class="eb-dropped-label">'+(low?'えらんだけど はずれた 文':'選んだが外れた文')+'</p><ol class="eb-cards eb-cards-dropped">'+dropped.map(card).join('')+'</ol></div>':'')
  +(b.line?'<p class="eb-line" role="status">'+esc(b.line)+'</p>':'')
  +'</section>';
}
/* ---------- Browser helpers (no-ops in Node) ---------- */
const reduced=w=>!!w?.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
// Draw threads from each linked card to the question/answer card.
// Layout offsets ignore transforms, so a card that is still flying in is measured at its resting place.
function offsetIn(el,board){let x=0,y=0,n=el;while(n&&n!==board){x+=n.offsetLeft||0;y+=n.offsetTop||0;n=n.offsetParent;}return n===board?{x,y,w:el.offsetWidth||0,h:el.offsetHeight||0}:null;}
function drawThreads(root,w=g){const board=root?.querySelector?.('.eb-board'),svg=board?.querySelector?.('.eb-threads'),target=board?.querySelector?.('.eb-target');if(!svg?.setAttribute||!target||typeof board.offsetWidth!=='number')return 0;const ids=(target.dataset.threads||'').split(' ').filter(Boolean),W=board.offsetWidth,H=board.offsetHeight,t=offsetIn(target,board);if(!t)return 0;svg.setAttribute('width',String(W));svg.setAttribute('height',String(H));svg.setAttribute('viewBox','0 0 '+W+' '+H);let out='',n=0;for(const id of ids){const c=board.querySelector('.eb-card[data-card="'+(w.CSS?.escape?w.CSS.escape(id):id)+'"]'),r=c&&offsetIn(c,board);if(!r)continue;const x1=r.x+r.w/2,y1=r.y+r.h-2,x2=t.x+t.w/2,y2=t.y+2,my=(y1+y2)/2;out+='<path class="eb-thread" d="M'+x1.toFixed(1)+' '+y1.toFixed(1)+' C'+x1.toFixed(1)+' '+my.toFixed(1)+' '+x2.toFixed(1)+' '+my.toFixed(1)+' '+x2.toFixed(1)+' '+y2.toFixed(1)+'"/>';n++;}svg.innerHTML=out;return n;}
// A traced sentence "flies" from its place in the text to its card on the board.
function fly(fromRect,card,w=g){if(!fromRect||!card?.animate||reduced(w))return false;const to=card.getBoundingClientRect();if(!to.width)return false;const dx=fromRect.left-to.left,dy=fromRect.top-to.top,s=Math.min(1.6,Math.max(.6,fromRect.width/Math.max(1,to.width)));card.animate([{transform:'translate('+dx+'px,'+dy+'px) scale('+s+')',opacity:.35},{transform:'none',opacity:1}],{duration:320,easing:'cubic-bezier(.2,.8,.2,1)'});return true;}
/* Tracing with a finger or mouse. Sentences stay real buttons, so tap and keyboard (Enter/Space) do the same thing.
   onTrace(id,mode) is called once per sentence crossed during one stroke. The click that ends a stroke is swallowed. */
function bindTrace(root,onTrace,w=g){const doc=root?.ownerDocument||w?.document;if(!root||typeof root.addEventListener!=='function'||typeof doc?.addEventListener!=='function'||root.__ebTrace)return false;root.__ebTrace=true;let stroke=null,swallow=false;
 const segAt=(x,y)=>{const el=doc.elementFromPoint?.(x,y);const b=el?.closest?.('.eb-seg,.eb-row')||el?.closest?.('tr')?.querySelector?.('.eb-row');return b&&root.contains(b)&&!b.disabled?b:null;};
 const idOf=b=>(b?.dataset?.act||'').split(':')[1]||null;
 root.addEventListener('pointerdown',e=>{const b=e.target?.closest?.('.eb-seg,.eb-row')||e.target?.closest?.('tr')?.querySelector?.('.eb-row');if(!b||b.disabled||e.button>0)return;stroke={x:e.clientX,y:e.clientY,first:b,id:idOf(b),mode:b.getAttribute('aria-pressed')==='true'?'remove':'add',active:false,seen:new Set()};b.classList.add('is-touch');});
 doc.addEventListener('pointermove',e=>{if(!stroke)return;const dx=e.clientX-stroke.x,dy=e.clientY-stroke.y;if(!stroke.active){if(Math.abs(dx)<16||Math.abs(dx)<Math.abs(dy))return;stroke.active=true;stroke.seen.add(stroke.id);onTrace(stroke.id,stroke.mode);}const b=segAt(e.clientX,e.clientY),id=idOf(b);if(id&&!stroke.seen.has(id)){stroke.seen.add(id);onTrace(id,stroke.mode);}});
 const end=()=>{if(stroke?.active)swallow=true;stroke?.first?.classList?.remove('is-touch');stroke=null;w.setTimeout?.(()=>{swallow=false;},0);}; // only the click fired by this pointerup
 doc.addEventListener('pointerup',end);doc.addEventListener('pointercancel',()=>{stroke?.first?.classList?.remove('is-touch');stroke=null;});
 root.addEventListener('click',e=>{if(swallow&&e.target?.closest?.('.eb-seg,.eb-row')){swallow=false;e.stopPropagation();e.preventDefault();}},true);return true;
}
// Keep a keyboard-focused sentence or table row clear of the docked board. Only the focus that a press itself causes
// (the pressed sentence, re-rendered with the same data-act) is left alone, so a tap never scrolls; Tab right after a tap still does.
function clearOfDock(root,t,w=g){const dock=root?.querySelector?.('.eb-dock');if(!t?.getBoundingClientRect||!dock?.getBoundingClientRect||dock.contains(t))return 0;const d=dock.getBoundingClientRect(),r=t.getBoundingClientRect();let by=0;if(r.bottom>d.top-6)by=Math.min(r.bottom-d.top+12,r.top-80);else if(r.top<70)by=r.top-80;if(by)w.scrollBy?.(0,by);return by;}
function bindDockFocus(root,w=g){if(!root||typeof root.addEventListener!=='function'||root.__ebDock)return false;root.__ebDock=true;let pressed={act:null,at:-1e9};
 root.addEventListener('pointerdown',e=>{const b=e.target?.closest?.('.eb-seg,.eb-row')||e.target?.closest?.('tr')?.querySelector?.('.eb-row');pressed={act:b?.dataset?.act||null,at:Date.now()};},true);
 root.addEventListener('keydown',()=>{pressed={act:null,at:-1e9};},true);
 root.addEventListener('focusin',e=>{const t=e.target?.closest?.('.eb-seg,.eb-row,.eb-passage button');if(!t)return;if(pressed.act&&t.dataset?.act===pressed.act&&Date.now()-pressed.at<1500)return;clearOfDock(root,t,w);});return true;}
// The docked board stays docked so traced cards and 「手がかりを決める」 are always in view. When the first sentence is on screen
// and the dock crosses it (large text, long first sentence), the dock's one-line question card folds away (the question is shown above).
function fitDock(root,w=g){const dock=root?.querySelector?.('.eb-dock'),first=root?.querySelector?.('.eb-seg,.eb-row');if(!dock?.classList||!first?.getBoundingClientRect)return '';dock.classList.remove('is-tight','is-static');const f=first.getBoundingClientRect(),d=dock.getBoundingClientRect();if(f.top<d.top&&f.bottom>d.top+1){dock.classList.add('is-tight');return 'tight';}return 'docked';}
const api={VERDICTS,bindDockFocus,clearOfDock,fitDock,toggle,strokeMode,cards,brief,line,closest,view,retrace,html,offsetIn,drawThreads,fly,bindTrace};
if(typeof module==='object'&&module.exports)module.exports=api;g.DokkaiEvidenceBoard=api;
})(globalThis);
