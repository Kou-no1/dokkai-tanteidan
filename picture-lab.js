/* R08 picture-symbol bridge; local visual diagrams, no external media or child records. */
(function(g){
'use strict';
/* Deliberately diagrammatic pictograms, not realistic illustrations. Fixed shapes encode identity, independent of hue. */
const icons={
 book:{name:'ほん',art:'<rect x="12" y="8" width="40" height="48" rx="4" fill="#f5d6a4"/><path d="M20 8v48M25 21h20M25 29h15M12 49h40" fill="none"/>'},
 pencil:{name:'えんぴつ',art:'<path d="m11 44 30-30 10 10-30 30-13 3z" fill="#f4cf72"/><path d="m35 20 10 10M11 44l10 10M8 57l5-8" fill="none"/>'},
 ball:{name:'ボール',art:'<circle cx="32" cy="32" r="23" fill="#f6cd97"/><path d="M9 32h46M32 9c-20 14-20 32 0 46M32 9c20 14 20 32 0 46" fill="none"/>'},
 cup:{name:'コップ',art:'<path d="M13 17h31l-4 33H17z" fill="#b9dcd9"/><path d="M44 23h5a9 9 0 0 1 0 18h-7M13 17c0-5 31-5 31 0s-31 5-31 0" fill="none"/>'},
 leaf:{name:'はっぱ',art:'<path d="M11 50C9 22 28 9 54 10c1 27-14 43-35 42" fill="#c5dfb7"/><path d="m9 56 34-34M24 40l-2-12M34 30l13 1" fill="none"/>'},
 key:{name:'かぎ',art:'<circle cx="21" cy="22" r="12" fill="#f5d885"/><circle cx="21" cy="22" r="5" fill="#fff"/><path d="m30 30 23 23-5 5-6-6-5 5-5-5 5-5-13-13" fill="#f5d885"/>'},
 desk:{name:'つくえ',art:'<rect x="6" y="19" width="52" height="8" rx="2" fill="#d8bd94"/><path d="M12 28v28M52 28v28M16 28h32v9H16z" fill="#f5e6ce"/>'},
 box:{name:'はこ',art:'<path d="M8 22 32 10l24 12v27L32 61 8 49Z" fill="#e7cba7"/><path d="m8 22 24 12 24-12M32 34v27M20 16l24 12" fill="none"/>'},
 shelf:{name:'たな',art:'<rect x="9" y="7" width="46" height="48" rx="2" fill="#f1e2c8"/><path d="M9 25h46M9 43h46M13 55v5M51 55v5" fill="none"/>'}
};
const iconIds=Object.keys(icons);
const locations=['desk','box','shelf'];
const words={left:'ひだり',right:'みぎ',above:'うえ',below:'した'};
const positionRows=[
 ['PV01','ほんの みぎ','book','right',['cup','book','pencil','leaf','key','ball'],['ball','pencil','cup']],
 ['PV02','コップの ひだり','cup','left',['book','ball','leaf','key','cup','pencil'],['leaf','key','book']],
 ['PV03','ボールの うえ','ball','above',['key','leaf','cup','book','ball','pencil'],['cup','book','leaf']],
 ['PV04','かぎの した','key','below',['cup','pencil','key','leaf','ball','book'],['book','ball','pencil']]
];
const orderRows=[
 ['PV05','はじめの ばしょ','book',['desk','shelf','box'],0],
 ['PV06','ふたつめの ばしょ','pencil',['shelf','box','desk'],1],
 ['PV07','さいごの ばしょ','ball',['box','desk','shelf'],2],
 ['PV08','ふたつめの ばしょ','cup',['box','shelf','desk'],1]
];
const placeName=id=>icons[id]?.name||'';
function adjacent(index,relation){const row=Math.floor(index/3),col=index%3;
 if(relation==='left')return col>0?index-1:-1;
 if(relation==='right')return col<2?index+1:-1;
 if(relation==='above')return row>0?index-3:-1;
 if(relation==='below')return row<1?index+3:-1;
 return -1;
}
const tasks=positionRows.map(([id,title,anchor,relation,board,choices])=>{
 const a=board.indexOf(anchor),b=adjacent(a,relation),answer=board[b];
 return {id,kind:'position',title,primary:'L04',secondary:['L05','L06'],level:'L2',board,anchor,relation,choices,answer,evidence:['c'+a,'c'+b],prompt:placeName(anchor)+'の '+words[relation]+'に あるのは どれ？',explain:placeName(anchor)+'の '+words[relation]+'の ますに、'+placeName(answer)+'が あるね。',bridge:placeName(anchor)+'の '+words[relation]+'に、'+placeName(answer)+'が あります。',skill:'根拠',home:'ほんと えんぴつなどを ならべて、「みぎ・ひだり・うえ・した」を つかって たずねあおう。'};
}).concat(orderRows.map(([id,title,object,frames,at],i)=>{
 const answer=frames[at],stage=['はじめ','ふたつめ','さいご'][at],choices=[...locations.slice(i%3),...locations.slice(0,i%3)];
 return {id,kind:'sequence',title,primary:'L05',secondary:['L06','L07'],level:'L2',object,frames,at,choices,answer,evidence:['f'+at],prompt:stage+'に '+placeName(object)+'が あった ばしょは どこ？',explain:(at+1)+'ばんの えを みると、'+placeName(object)+'は '+placeName(answer)+'に あるね。',bridge:'はじめは '+placeName(frames[0])+'。つぎは '+placeName(frames[1])+'。さいごは '+placeName(frames[2])+'に、'+placeName(object)+'が ありました。',skill:'順序',home:'ものを 3つの ばしょに うつして、はじめ・つぎ・さいごを ことばで はなそう。'};
}));
function find(id){return tasks.find(q=>q.id===id)||null;}
function evidenceIds(q){return !q?[]:q.kind==='position'?q.board.map((_,i)=>'c'+i):q.frames.map((_,i)=>'f'+i);}
function checkEvidence(q,selected){if(!q||!Array.isArray(selected)||new Set(selected).size!==selected.length||selected.some(x=>!evidenceIds(q).includes(x)))return null;return {covered:q.evidence.every(id=>selected.includes(id)),exact:q.evidence.length===selected.length&&q.evidence.every(id=>selected.includes(id)),extra:selected.filter(id=>!q.evidence.includes(id))};}
function evaluate(q,selected,answer){if(!q||!q.choices.includes(answer))return null;const e=checkEvidence(q,selected);return e?{answer:answer===q.answer,evidence:e}:null;}
function picture(id,label=false){const icon=icons[id];if(!icon)return '';return '<span class="pv-icon"><svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true" focusable="false" stroke="#283d4b" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">'+icon.art+'</svg>'+(label?'<span class="pv-icon-name">'+icon.name+'</span>':'')+'</span>';}
function cellLabel(q,i){return ((i<3?'うえ':'した')+'の '+(i%3===0?'ひだり':i%3===1?'まんなか':'みぎ')+'、'+placeName(q.board[i]));}
function frameLabel(q,i){return (i+1)+'ばん、'+placeName(q.object)+'は '+placeName(q.frames[i])+'に ある';}
function frame(q,i,labels=false){const place=q.frames[i];return '<span class="pv-frame-num">'+(i+1)+'ばん</span><span class="pv-places">'+locations.map(id=>'<span class="pv-place"><span class="pv-token">'+(id===place?picture(q.object):'')+'</span>'+picture(id,labels)+'</span>').join('')+'</span>';}
function names(q){return (q.kind==='position'?q.board.map((_,i)=>cellLabel(q,i)):q.frames.map((_,i)=>frameLabel(q,i))).join('。')+'。';}

/* Parallel text practice from the same canonical spatial/sequence data. */
function textTask(id){
 if(typeof id!=='string'||!/^PT0[1-8]$/.test(id))return null;
 const q=find('PV'+id.slice(2));if(!q)return null;
 const lines=q.kind==='position'?q.board.map((item,i)=>({id:'c'+i,text:placeName(item)+'は、'+(i<3?'うえ':'した')+'の だんの '+['ひだり','まんなか','みぎ'][i%3]+'に あります。'})):q.frames.map((place,i)=>({id:'f'+i,text:['はじめに','つぎに','さいごに'][i]+'、'+placeName(q.object)+'は '+placeName(place)+'に ありました。'}));
 const prompt=q.kind==='position'?placeName(q.anchor)+'の すぐ '+words[q.relation]+'に あるのは どれ？':q.prompt;
 return {id,sourceId:q.id,kind:q.kind,title:q.title,lines,prompt,choices:q.choices.slice(),answer:q.answer,evidence:q.evidence.slice(),explain:q.explain.replace(/えを みると/,'文を よむと').replace(/ばんの え/,'ばんの 文'),bridge:q.bridge,home:q.home,primary:'L06',secondary:[q.primary,'L07'],level:'L2'};
}
function textTransfer(sourceId){const q=find(sourceId);if(!q)return null;const group=tasks.filter(t=>t.kind===q.kind),next=group[(group.indexOf(q)+1)%group.length];return textTask('PT'+next.id.slice(2));}
function evaluateText(t,selected,answer){if(!t)return null;const q=find(t.sourceId);if(!q||t.id!=='PT'+q.id.slice(2))return null;return evaluate(q,selected,answer);}
function textVisual(t){const q=t&&find(t.sourceId);if(!q)return '';return '<div class="'+(q.kind==='position'?'pv-board':'pv-frames')+' pt-visual">'+evidenceIds(q).map((id,i)=>'<div class="pt-visual-item" data-pt-visual="'+id+'">'+(q.kind==='position'?picture(q.board[i],true):frame(q,i,true))+'</div>').join('')+'</div>';}
const textTasks=tasks.map(q=>textTask('PT'+q.id.slice(2)));

const api={schemaVersion:1,icons,iconIds,locations,tasks,find,adjacent,placeName,evidenceIds,checkEvidence,evaluate,picture,cellLabel,frameLabel,frame,names,textTasks,textTask,textTransfer,evaluateText,textVisual};
if(typeof module==='object'&&module.exports)module.exports=api;g.PictureLab=api;
})(globalThis);
