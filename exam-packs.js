/* S13 bundled exam practice over existing free content. */
(function(g){
'use strict';
/* Curated pathways over existing free original questions. Not a scored or timed mock exam. */
const packs=[
 {id:'EP01',label:'セット1',name:'本文の根拠をつなぐ',description:'物語・説明文・理科資料から、変化のきっかけと根拠を説明する。',passageIds:['S13-T55','S13-T65','S13-T58'],goals:['人物の気持ちや行動の変化を、本文で確かめる。','筆者の主張と具体例を結び付けてまとめる。','実験の条件と数値を区別して説明する。']},
 {id:'EP02',label:'セット2',name:'主張と条件を読み比べる',description:'物語・二つの文章・算数資料で、異なる情報と判断の根拠を整理する。',passageIds:['S13-T62','S13-T66','S13-T60'],goals:['人物の見方が変わる理由を、前後の描写から考える。','二人の筆者の共通点と相違点を、両方の文章から示す。','必要数・袋数・予算の条件を照合する。']},
 {id:'EP03',label:'セット3',name:'判断できる範囲を考える',description:'説明文・異なる意見・適性検査型の資料を使い、根拠と判断の限界を考える。',passageIds:['S13-T64','S13-T67','S13-T63'],goals:['模型が示す情報と、示さない情報を区別する。','二人の考えの違いと共通の目的を確かめる。','条件が変わったときの候補を見直し、提案する。']}
];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function find(id){return packs.find(x=>x.id===id)||null;}
function track(P,id){
 const pack=find(id);if(!pack||!Array.isArray(P))return null;
 const passages=pack.passageIds.map(pid=>P.find(x=>x.id===pid));
 if(passages.some(p=>!p||p.grade<5||!Array.isArray(p.questions)||!p.questions.length))return null;
 const items=passages.flatMap(p=>p.questions.map(q=>({p,q})));
 if(new Set(items.map(x=>x.q.id)).size!==items.length)return null;
 return {...pack,kind:'exam',pack:true,grade:null,passages,items,passageIds:pack.passageIds.slice(),goals:pack.goals.slice()};
}
function counts(t){if(!t)return null;const objective=t.items.filter(x=>x.q.mode==='objective').length,writing=t.items.filter(x=>x.q.mode==='writing').length;return {total:t.items.length,objective,writing,other:t.items.length-objective-writing};}
function summary(P,id,E,state){
 const t=track(P,id);if(!t)return null;
 const r=E.courseProgress(t,state),c=counts(t);
 return {...c,attempted:r.attempted,objectiveAttempted:r.objectiveAttempted,answers:r.answers,evidence:r.evidence,review:r.review,ungradedAttempted:r.ungradedAttempted,next:r.next,parts:t.passages.map(p=>{const items=r.entries.filter(x=>x.p.id===p.id),done=items.filter(x=>x.attempt);return {id:p.id,title:p.title,total:items.length,attempted:done.length,objectiveAttempted:done.filter(x=>x.q.mode==='objective').length,writingAttempted:done.filter(x=>x.q.mode==='writing').length};})};
}
function sheet(P,W,id,kind='problem'){
 const t=track(P,id);if(!t||!['problem','answer','guide'].includes(kind)||!W?.render)return '';
 const c=counts(t),code='S13-'+id,answer=kind==='answer',guide=kind==='guide',name=guide?'家庭・授業用ガイド':answer?'解答・解説冊子':'問題冊子';
 let h='<div class="ep-bundle" data-ep-kind="'+kind+'"><section class="ep-intro"><p class="ep-brand">まなびたね ｜ 読解探偵団　受験発展</p><div class="ep-cover-title"><span>'+esc(t.label)+'</span><h1>'+esc(t.name)+'</h1><p>'+esc(name)+'</p></div><p class="ep-meta">'+code+' ｜ 小5・6目安 ｜ 3教材・'+c.total+'問（選択式'+c.objective+'・記述式'+c.writing+'）</p>';
 if(kind==='problem')h+='<p class="ep-name">日付：＿＿月＿＿日　名前：＿＿＿＿＿＿＿＿＿＿（任意）</p>';
 h+='<p>'+esc(t.description)+'</p><div class="ep-paper-steps"><div><b>1</b><span>問いと本文を読む</span></div><div><b>2</b><span>根拠に線を引く</span></div><div><b>3</b><span>理由を自分の言葉にする</span></div></div><h2>取り組む順番</h2><div class="ep-paper-parts">'+t.passages.map((p,i)=>'<div class="ep-paper-part"><span class="ep-part-no">'+(i+1)+'</span><div><h3>'+esc(p.title)+'</h3><p class="ep-meta">'+esc(p.id)+' ｜ '+esc(p.genre)+' ｜ '+p.questions.length+'問</p><p>'+esc(t.goals[i])+'</p></div>'+(answer?'':'<span class="ep-date">□ 取り組んだ<br>日付：＿＿＿</span>')+'</div>').join('')+'</div>';
 if(guide){
  h+='<h2>家庭・授業での進め方</h2><p>1教材ずつ、自分のペースで解く。答え合わせの前に根拠を示す。選択式の答えと根拠は別に確認し、記述は解答例との一致ではなく観点に沿って振り返る。</p><div class="ep-coach"><div><strong>答えが合っても根拠が曖昧</strong><p>どの文・資料のどの行が答えを支えるか、本人に指し示してもらう。</p></div><div><strong>根拠は合うが選択肢が違う</strong><p>選択肢の条件・主語・範囲と、根拠の文を比べ直す。</p></div><div><strong>記述がまとまらない</strong><p>結論、根拠、理由の順に口頭で話し、短い構成メモから書く。</p></div></div><p>紙からアプリへ：教材IDまたは '+code+' を教材ID検索に入力。別の文章で同じ読み方を試す。紙の記録は自動取り込みされない。</p>';
 }else if(answer){
  h+='<h2>解答解説の使い方</h2><p>根拠の例は一通りとは限りません。選択肢を比較し、記述は必要な情報と問いへの答えがあるか確かめましょう。文章の一語一句の一致を求めません。</p>';
 }else{
  h+='<h2>最後に振り返る</h2><p>□ 根拠を見つけた　□ 選択肢を本文と比べた　□ 記述の条件を確認した</p><p>次に練習したい読み方：＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿</p><p>問題用紙のみを印刷し、解答・解説は別に用意してください。</p>';
 }
 h+='<p class="ep-disclaimer">'+code+' ｜ 無料の既存オリジナル教材をまとめた試作。入試の過去問・模試・合格判定ではありません。第三者教材レビュー前。販売・価格は未確定。</p></section>';
 if(!guide)h+=t.passages.map((p,i)=>'<section class="ep-chapter" data-ep-chapter="'+esc(p.id)+'"><div class="ep-chapter-label">'+code+' ｜ 教材 '+(i+1)+' / 3</div>'+W.render(p,{kind,ruby:true})+'</section>').join('');
 return h+'</div>';
}
const api={schemaVersion:1,packs,find,track,counts,summary,sheet};if(typeof module==='object'&&module.exports)module.exports=api;g.ExamPacks=api;
})(globalThis);
