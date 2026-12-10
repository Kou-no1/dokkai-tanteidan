/* R08 story ordering: one source for narration, picture states, answers and cut-out sheets. */
(function(g){
'use strict';
/* Canonical object-location state diagrams; these are schematic picture cards, not scene illustrations. */
const zones=['desk','box','shelf'];
const names={desk:'つくえ',box:'はこ',shelf:'たな',book:'ほん',pencil:'えんぴつ',ball:'ボール',cup:'コップ',leaf:'はっぱ',key:'かぎ'};
const raw=[
{id:'ST01',title:'ほんを しまおう',person:'みお',start:{book:'desk',pencil:'shelf'},moves:[['book','box'],['book','shelf']],shuffle:[1,2,0],ask:{kind:'place',at:1,item:'book'},home:'ほんを 3つの ばしょに うつし、じゅんばんを はなしてみよう。'},
{id:'ST02',title:'つくえの かたづけ',person:'ゆう',start:{pencil:'desk',key:'desk',book:'box'},moves:[['pencil','box'],['key','shelf']],shuffle:[2,0,1],ask:{kind:'move',at:2},home:'つくえに あるものを ひとつずつ かたづけ、なにを うつしたか たしかめよう。'},
{id:'ST03',title:'はこに いれる',person:'そら',start:{leaf:'desk',ball:'shelf',cup:'box'},moves:[['leaf','box'],['ball','box']],shuffle:[1,0,2],ask:{kind:'move',at:1},home:'3つの ものを ならべ、はこへ ひとつずつ うつそう。まえと あとの ちがいを はなそう。'},
{id:'ST04',title:'かぎの おひっこし',person:'なつ',start:{key:'shelf',cup:'desk',pencil:'box'},moves:[['key','desk'],['key','box']],shuffle:[2,1,0],ask:{kind:'place',at:2,item:'key'},home:'なくさない ばしょを きめ、ものの ばしょを ことばで つたえよう。'},
{id:'ST05',title:'みんなの もちもの',person:'はる',start:{book:'desk',pencil:'desk',cup:'shelf'},moves:[['book','shelf'],['pencil','box'],['cup','box']],shuffle:[2,0,3,1],ask:{kind:'move',at:3},home:'3つの ものを べつべつに うつして、さいごに うつした ものを たずねよう。'},
{id:'ST06',title:'あそびの あとかたづけ',person:'りん',start:{ball:'desk',leaf:'desk',key:'shelf'},moves:[['ball','box'],['leaf','shelf'],['key','box']],shuffle:[3,1,0,2],ask:{kind:'place',at:2,item:'leaf'},home:'4まいの えを かくか、ものを うごかして、はじめ・つぎ・さいごを せつめいしよう。'}
];
const name=id=>names[id]||'';
const ordinal=['はじめ','ふたつめ','みっつめ','よっつめ'];
const letters=['A','B','C','D'];
function build(r){
 let state={...r.start};const itemIds=Object.keys(state),frames=[{state:{...state},line:'はじめ、'+itemIds.map(id=>name(id)+'は '+name(state[id])+'に ありました。').join('')}];
 r.moves.forEach(([item,to],i)=>{if(!Object.hasOwn(state,item)||!zones.includes(to)||state[item]===to)throw Error('invalid move '+r.id);state={...state,[item]:to};frames.push({state:{...state},line:(i===r.moves.length-1?'さいごに、':'つぎに、')+r.person+'は '+name(item)+'を '+name(to)+'に うつしました。'});});
 const frameIds=frames.map((_,i)=>'f'+i),cards=r.shuffle.map((n,i)=>({id:letters[i],frame:frameIds[n],state:frames[n].state,line:frames[n].line})),order=frameIds.map(id=>cards.find(c=>c.frame===id).id),a=r.ask;
 const answer=a.kind==='place'?frames[a.at].state[a.item]:r.moves[a.at-1][0];
 const evidence=a.kind==='place'?[order[a.at]]:[order[a.at-1],order[a.at]];
 const prompt=a.kind==='place'?ordinal[a.at]+'の えで、'+name(a.item)+'は どこに ある？':ordinal[a.at]+'の えで、まえの えから ばしょが かわった ものは どれ？';
 const explain=a.kind==='place'?order[a.at]+'の えを みると、'+name(a.item)+'は '+name(answer)+'に あるね。':order[a.at-1]+'と '+order[a.at]+'の えを くらべると、'+name(answer)+'の ばしょが かわったね。';
 return {id:r.id,title:r.title,primary:'L06',secondary:['L05','L07','M03'],level:frames.length===4?'L3':'L2',actor:r.person,frames,cards,order,story:frames.map(f=>f.line).join(' '),ask:{...a,prompt,answer,choices:a.kind==='place'?zones.slice():itemIds.slice(),evidence,explain},home:r.home};
}
const tasks=raw.map(build);
function find(id){return tasks.find(q=>q.id===id)||null;}
function validOrder(q,order){return !!q&&Array.isArray(order)&&order.length===q.cards.length&&new Set(order).size===order.length&&order.every(id=>q.cards.some(c=>c.id===id));}
function orderResult(q,order){if(!validOrder(q,order))return null;const matches=order.map((id,i)=>id===q.order[i]);return {matches,exact:matches.every(Boolean)};}
function answerResult(q,evidence,answer){if(!q||!Array.isArray(evidence)||new Set(evidence).size!==evidence.length||evidence.some(id=>!q.cards.some(c=>c.id===id))||!q.ask.choices.includes(answer))return null;const covered=q.ask.evidence.every(id=>evidence.includes(id));return {answer:answer===q.ask.answer,evidence:{covered,exact:covered&&evidence.length===q.ask.evidence.length}};}
function placeCard(q,id){return q?.cards.find(c=>c.id===id)||null;}
function cardDescription(q,id){const c=placeCard(q,id);return c?c.id+'、'+Object.entries(c.state).map(([item,zone])=>name(item)+'は '+name(zone)+'に ある').join('。'):'';}
function scene(P,q,id,labels=false){
 const c=placeCard(q,id);if(!c)return '';
 return '<span class="st-scene"><span class="st-letter">'+id+'</span><span class="st-zones">'+zones.map(zone=>'<span class="st-zone"><span class="st-objects">'+Object.entries(c.state).filter(([,z])=>z===zone).map(([item])=>P.picture(item,labels)).join('')+'</span><span class="st-place">'+P.picture(zone,labels)+'</span></span>').join('')+'</span></span>';
}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function renderPaper(P,id,kind='problem'){
 const q=find(id);if(!q||!['problem','answer'].includes(kind))return '';
 const problem=kind==='problem',code='S13-'+id;
 let h='<article class="st-paper" data-st-paper-kind="'+kind+'"><div class="st-paper-head"><p>まなびたね ｜ 読解探偵団　えカード</p><h1>'+esc(q.title)+'</h1><p>'+code+' ｜ '+(problem?'もんだい':'こたえ・おうちの人へ')+' ｜ '+q.cards.length+'まい</p></div>';
 if(problem){
  h+='<div class="st-paper-name">ひづけ：＿＿月＿＿日　なまえ：＿＿＿＿＿＿＿＿</div><h2>1　おはなしを よむ・きく</h2><p class="st-paper-script">'+esc(q.story)+'</p><p class="st-paper-small">きく れんしゅうでは、おうちの人に よんでもらい、この 文は かくそう。</p><h2>2　えを ならべる</h2><p class="st-paper-small">てんせんで きりとるか、きごうを かいて ならべよう。</p><div class="st-paper-cards">'+q.cards.map(c=>'<div class="st-cut-card">'+scene(P,q,c.id,true)+'</div>').join('')+'</div><div class="st-order-blanks">'+q.cards.map((_,i)=>'<span><b>'+(i+1)+'</b> ＿＿</span>').join('<span aria-hidden="true">→</span>')+'</div><h2>3　てがかりと こたえ</h2><p>'+esc(q.ask.prompt)+'</p><p>てがかりの え（きごう）：＿＿＿＿＿＿</p><div class="st-paper-choices">'+q.ask.choices.map(id=>'<span>□ '+P.picture(id,true)+'</span>').join('')+'</div><p>わけ：＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿</p>';
 }else{
  h+='<h2>よみきかせの だいほん</h2><p>'+esc(q.story)+'</p><h2>じゅんばんの こたえ</h2><p class="st-answer-order">'+q.order.join(' → ')+'</p><div class="st-paper-cards st-answer-cards">'+q.order.map(id=>'<div class="st-cut-card">'+scene(P,q,id,true)+'</div>').join('')+'</div><h2>てがかりと こたえ</h2><p>てがかり：'+q.ask.evidence.join('・')+'　こたえ：'+esc(name(q.ask.answer))+'</p><p>'+esc(q.ask.explain)+'</p><h2>おうちで</h2><p>'+esc(q.home)+'</p><p class="st-paper-small">聞き取り・文字支援・絵の認識は別の負荷です。順番、根拠、答えを別々に確認し、能力の判定には使いません。</p>';
 }
 return h+'<p class="st-paper-footer">'+code+' ｜ 独自の絵記号教材・教員レビュー前。アプリの教材ID検索で復習。</p></article>';
}
const api={schemaVersion:1,zones,tasks,find,build,name,validOrder,orderResult,answerResult,placeCard,cardDescription,scene,renderPaper};if(typeof module==='object'&&module.exports)module.exports=api;g.StoryLab=api;
})(globalThis);
