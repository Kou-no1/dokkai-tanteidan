/* S13 writing worksheets; canonical content from WritingLab, no storage. */
(function(g){
'use strict';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function catalog(D,band=null){return D.tasks.filter(q=>band===null||q.band===band);}
function guide(q){return ['まず問いを読み、何を答えるのか本人に説明してもらいましょう。','本文のどの言葉からそう考えたかを聞き、線を引いた理由を確かめましょう。','構成メモは短い言葉で十分です。代わりに答えを書かないようにしましょう。','解答例と同じ言い方でなくても、問いに答え、必要な根拠があれば認めましょう。',q.transfer];}

function paperSteps(kind){const labels=kind==='problem'?['問いを読む','根拠に線','構成メモ','自分の文']:['根拠を確かめる','解答例を読む','観点で見直す'];return '<div class="paper-flow" aria-label="学習の手順">'+labels.map((label,i)=>'<div class="paper-flow-step"><b>'+String(i+1)+'</b><span>'+esc(label)+'</span></div>').join('')+'</div>';}
function planFields(q){return '<div class="wlp-note-grid wlp-thinking">'+q.roles.map((role,i)=>'<div class="wlp-note"><div class="wlp-note-head"><span class="paper-num">'+(i+1)+'</span><strong>'+esc(role)+'</strong></div><div class="wlp-note-number">根拠番号：＿＿</div><div class="wlp-note-space"></div></div>').join('')+'</div>';}
function proofMap(q){return '<div class="wlp-proof-map" aria-label="根拠から解答への組み立て">'+q.groups.map((group,i)=>'<div class="wlp-proof-row"><div class="wlp-proof-ids"><span class="wlp-small">文・資料</span><strong>'+group.ids.map(n=>n+1).join(' または ')+'</strong></div><span class="paper-arrow" aria-hidden="true">→</span><div class="wlp-proof-role"><span class="wlp-small">使う情報 '+(i+1)+'</span><strong>'+esc(group.label)+'</strong></div></div>').join('')+'<div class="wlp-proof-bottom">↓　選んだ根拠をつないで解答を組み立てる</div></div>';}
function paperColumns(q){return q.band<=40?10:20;}

function render(D,id,kind='problem'){
 const q=D.find(id);if(!q||!['problem','answer','guide'].includes(kind))return '';
 const b=D.getBand(q.band),answer=kind==='answer',problem=kind==='problem',code='S13-'+q.id;
 const title=kind==='problem'?'問題用紙':answer?'解答・解説':'保護者・先生用ガイド';
 const text='<div class="wlp-source"><h2>本文・資料</h2>'+q.lines.map((line,i)=>'<p class="wlp-source-line"><span class="wlp-number">'+(i+1)+'</span><span>'+esc(line)+'</span></p>').join('')+'</div>';
 const intro='<header class="wlp-header"><p>まなびたね ｜ 読解探偵団　記述研究室</p><div class="wlp-title"><h1>'+esc(q.title)+'</h1><span>'+esc(title)+'</span></div><p class="wlp-meta">'+esc(code)+'　｜　'+b.min+'〜'+b.max+'字　｜　'+esc(q.genre)+'</p></header>';
 let h=intro+(kind==='guide'?'':paperSteps(kind));
 if(problem){
  h+='<p class="wlp-name">日付：＿＿月＿＿日　名前：＿＿＿＿＿＿＿＿＿＿</p>'+'<section class="wlp-question"><h2>1　問いを読む</h2><p>'+esc(q.prompt)+'</p></section>'+text.replace('<h2>本文・資料</h2>','<h2>2　本文・資料に根拠線を引く</h2>')+'<section class="wlp-plan"><h2>3　構成メモ</h2>'+planFields(q)+'</section><section class="wlp-writing"><h2>4　記述解答（'+b.min+'〜'+b.max+'字）</h2><div class="wlp-cells" role="img" aria-label="'+b.max+'字の記述欄" data-paper-cols="'+paperColumns(q)+'" style="--wlp-cols:'+paperColumns(q)+'">'+Array.from({length:b.max},(_,i)=>'<span class="wlp-cell">'+((i+1)%paperColumns(q)===0?'<small>'+String(i+1)+'</small>':'')+'</span>').join('')+'</div><p class="wlp-small">句読点も1字として数えます。空白は字数に含めません。</p></section><section class="wlp-final"><h2>見直し</h2><p>□ 問いに答えた　　□ 根拠を使った　　□ 字数を確かめた</p></section>';
 }else if(answer){
  h+=text+'<section class="wlp-question"><h2>問い</h2><p>'+esc(q.prompt)+'</p></section><section class="wlp-evidence"><h2>根拠の見つけ方</h2>'+proofMap(q)+'<p class="wlp-small">一つの根拠の例です。文章全体から妥当な根拠を選んでもかまいません。</p></section><section class="wlp-example"><h2>解答例（'+D.count(q.sample)+'字）</h2><p>'+esc(q.sample)+'</p></section><section class="wlp-criteria"><h2>自分の解答を確かめる観点</h2><ul>'+q.criteria.map(c=>'<li>□ '+esc(c)+'</li>').join('')+'</ul><p class="wlp-small">解答例との一語一句の一致を求めません。</p></section>';
 }else{
  h+='<section class="wlp-guide"><h2>この教材で練習すること</h2><p>'+esc(b.desc)+'。'+esc(q.skill)+'に関係する独自練習です。</p><h2>声かけの順序</h2><ol>'+guide(q).map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol><h2>見取りの観点</h2><ul>'+q.criteria.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul><h2>困ったときは</h2><p>'+esc(q.hint)+'</p><p>書くことが難しければ、まず口頭で説明し、短い言葉でメモしてから文章にしましょう。読字・語彙・書字の難しさを読解力と混同しないようにします。</p><p>模範解答を見た後は別の本文で、根拠の選び方や説明の仕方を試しましょう。</p></section>';
 }
 return '<article class="wlp-paper" data-wlp-kind="'+kind+'" data-wlp-id="'+esc(id)+'">'+h+'<p class="wlp-footer">教材ID '+esc(code)+' ｜ 独自教材・教員レビュー前。試作版。販売教材ではありません。</p></article>';
}
const api={catalog,render,guide,paperColumns};if(typeof module==='object'&&module.exports)module.exports=api;g.WritingPrint=api;
})(globalThis);
