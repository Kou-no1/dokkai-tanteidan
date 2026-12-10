/* Print companion: canonical FeatureLab seeds. */
(function(g){
'use strict';
const catalog=[
{id:'FC00',mode:'classify',seed:0,title:'かたちから なかまわけ'},
{id:'FC01',mode:'classify',seed:1,title:'おおきさから なかまわけ'},
{id:'FD00',mode:'describe',seed:0,title:'ふたつの ことば ①'},
{id:'FD02',mode:'describe',seed:2,title:'ふたつの ことば ②'},
{id:'FD01',mode:'describe',seed:1,title:'みっつの ことば ①'},
{id:'FD03',mode:'describe',seed:3,title:'みっつの ことば ②'}
];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function find(id){return catalog.find(x=>x.id===id)||null;}
function task(F,id){const x=find(id);return x?F.generate(x.seed,x.mode):null;}
function token(id){const x=find(id);return x?(x.mode==='classify'?'c':'d')+x.seed:null;}
function card(F,c,identified=true){return '<div class="fp-cut-card"'+(identified?' data-fp-card="'+esc(c.id)+'"':'')+'>'+(identified?'<span class="fp-letter">'+esc(c.id)+'</span>':'')+F.symbol(c)+'</div>';}
function render(F,id,kind='problem'){
 const x=find(id),q=task(F,id);if(!x||!q||!['problem','answer'].includes(kind))return '';
 const answer=kind==='answer',code='S13-'+id;
 let h='<article class="fp-paper" data-fp-kind="'+kind+'"><div class="fp-head"><p>まなびたね ｜ 読解探偵団　ことばと えカード</p><h1>'+esc(x.title)+'</h1><p>'+code+' ｜ '+(answer?'こたえ・おうちの人へ':'もんだい・きりとりカード')+'</p></div>';
 if(!answer)h+='<p class="fp-name">ひづけ：＿＿月＿＿日　なまえ：＿＿＿＿＿＿＿＿</p>';
 if(q.mode==='classify'){
  if(!answer)h+='<div class="fp-guide"><b>1</b> てんせんで きりとる → <b>2</b> なかまに わける → <b>3</b> わけかたを かえる</div><p>おなじ 4まいを 2かい つかおう。きりとらず、きごうを かいても いいよ。</p>';
  else h+='<h2>わけかたの こたえ</h2><p>かたちと おおきさ。おなじ えでも、てがかりを かえると なかまが かわります。</p>';
  h+='<div class="fp-cards fp-four">'+q.cards.map(c=>card(F,c)).join('')+'</div>';
  h+=q.rounds.map((k,i)=>'<section class="fp-round"><h2>'+(i+1)+'　'+esc(F.keyLabel(k))+'で わける</h2><div class="fp-groups">'+q.values[k].map(v=>'<div class="fp-group"><strong>'+esc(F.label(k,v))+'</strong><p class="'+(answer?'fp-answer-ids':'fp-empty')+'">'+(answer?esc(q.cards.filter(c=>c[k]===v).map(c=>c.id).join('・')):'＿＿＿＿　＿＿＿＿')+'</p></div>').join('')+'</div></section>').join('');
  if(answer)h+='<h2>おうちで ためす</h2><p>安全に扱える大きめの積み木や文房具を使い、別の基準で分け直してみましょう。どんな特徴を見たか、本人の言葉で説明する機会を作ります。</p>';
  else h+='<p>わけかたを かえて、きづいた こと：＿＿＿＿＿＿＿＿＿＿＿＿</p>';
 }else{
  const target=F.getCard(q,q.target);
  if(!answer){
   h+='<div class="fp-guide"><b>1</b> えらぶ → <b>2</b> ことばで つたえる → <b>3</b> あいてが さがす</div><div class="fp-secret"><div><strong>はなす 人だけ みる え</strong><p class="fp-small">ここを きりとるか、かくして あいてに みせないでね。</p></div>'+card(F,target,false)+'</div><h2>あいてが みる えカード</h2><div class="fp-cards">'+q.cards.map(c=>card(F,c)).join('')+'</div><h2>どんな ことばで つたえる？</h2><div class="fp-clue-fields">'+q.keys.map(k=>'<div><strong>'+esc(F.keyLabel(k))+'</strong><p class="fp-empty">＿＿＿＿＿＿</p></div>').join('')+'</div><p>あいてが えらんだ きごう：＿＿＿　のこった え：＿＿まい</p>';
  }else{
   h+='<h2>つたえたい えと ことばの れい</h2><div class="fp-secret">'+card(F,target,false)+'<div><p class="fp-example">'+esc(F.example(q))+'</p><p>対象のカード：<b>'+esc(target.id)+'</b></p></div></div><h2>ことばが ふえると どうなる？</h2><div class="fp-count-flow">';
   let clues={};h+='<div><span>まだ なし</span><strong>'+q.cards.length+'まい</strong></div>';
   for(const k of q.keys){clues={...clues,[k]:target[k]};const r=F.evaluate(q,clues);h+='<div><span>'+esc(F.label(k,target[k]))+'</span><strong>'+r.matches.length+'まい</strong><small>'+esc(r.matches.join('・'))+'</small></div>';}
   h+='</div><div class="fp-cards">'+q.cards.map(c=>card(F,c)).join('')+'</div><h2>おうちで ためす</h2><p>ことばの順番は自由です。条件が足りないときは「どこが ちがう？」、対象が残らないときは「どの ことばを かえる？」と尋ねてみましょう。別の物でも試します。</p>';
  }
 }
 return h+'<p class="fp-footer">'+code+' ｜ 教員レビュー前の独自教材。アプリで同じカードを練習できます。切り取りは大人と一緒に。'+(answer?' 発話や能力の判定には使いません。':'')+'</p></article>';
}
const api={catalog,find,task,token,render};if(typeof module==='object'&&module.exports)module.exports=api;g.FeaturePrint=api;
})(globalThis);
