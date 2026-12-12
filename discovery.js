/* Normal reading: display-only discovery aid. No history writes, scoring or answer hints before submission. */
(function(g){'use strict';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function selectedIds(p,selected){const picks=new Set(Array.isArray(selected)?selected:[]);return (p?.segments||[]).map(s=>s.id).filter(id=>picks.has(id));}
function evidenceSets(q,answer){const sets=q?.mode==='open'?q.evidence?.[String(answer)]:q?.evidence;return Array.isArray(sets)?sets.filter(s=>Array.isArray(s)&&s.length>0):[];}
function compare(p,q,selected,answer,E){if(!p?.segments||!q||!E?.result)return null;const own=selectedIds(p,selected),sets=evidenceSets(q,answer),r=E.result(q,own,answer);
 const order=new Map(p.segments.map((s,i)=>[s.id,i]));const sort=ids=>ids.slice().sort((a,b)=>(order.get(a)??Infinity)-(order.get(b)??Infinity));
 const choices=sets.map((ids,i)=>{const example=sort([...new Set(ids)]),shared=example.filter(id=>own.includes(id)),missing=example.filter(id=>!own.includes(id)),additional=own.filter(id=>!example.includes(id));return {index:i,example,shared,missing,additional};});
 // Select an exact example first, then any completely covered example; otherwise choose the closest partial example.
 choices.sort((a,b)=>Number(b.missing.length===0)-Number(a.missing.length===0)||Number(b.shared.length>0)-Number(a.shared.length>0)||(a.missing.length+a.additional.length)-(b.missing.length+b.additional.length)||b.shared.length-a.shared.length||a.index-b.index);
 const best=choices[0]||null;
 return {answer:r.answer,evidence:r.evidence,mode:q.mode,own,best,alternatives:choices.length};
}
function steps(labels,index){return '<div class="steps discovery-steps" aria-label="学習の進み方" style="--discovery-cols:'+labels.length+'">'+labels.map((label,i)=>'<span class="step '+(i===index?'current':i<index?'done':'')+'" '+(i===index?'aria-current="step"':'')+'><span class="discovery-step-number" aria-hidden="true">'+(i<index?'✓':i+1)+'</span><span class="discovery-step-label">'+esc(label)+'</span><small class="discovery-step-state">'+(i===index?'いま ここ':i<index?'確認ずみ':'つぎの 手順')+'</small></span>').join('')+'</div>';}
function memo(p,selected,stage){if(!['evidence','choice','reason'].includes(stage))return '';const own=selectedIds(p,selected),low=p.grade<=2;return '<aside class="discovery-memo" aria-label="'+(low?'てがかり メモ':'手がかりメモ')+'"><div><strong>'+ (low?'てがかり メモ':'手がかりメモ')+'</strong><span class="discovery-count">'+own.length+(low?' こ':'か所')+'</span></div><p>'+(own.length?own.map(id=>esc(id.slice(1))+'番').join('・'):(low?'文を おして、せんを ひこう。':'本文・資料から手がかりを選ぼう。'))+'</p><small>'+(low?'えらんだ ところを つかって かんがえよう。':'選んだ場所の数です。正しさは答え合わせで確かめます。')+'</small></aside>';}
const captions={exact:['根拠例と一致','選んだ場所が根拠例の一組と一致したよ。'],extra:['必要な根拠は見つかった','追加で選んだ場所も答えに必要か考えよう。'],partial:['一部の根拠を見つけた','まだつながっていない場所を読み直そう。'],missing:['根拠を見直そう','問いに直接つながる場所を探し直そう。'],self:['自分の考えを確認','根拠例を一つに決めず、本文とのつながりを考えよう。']};
function result(p,q,selected,answer,E){const v=compare(p,q,selected,answer,E);if(!v)return '';const low=p.grade<=2,ev=captions[v.evidence]||captions.self;
 const objective=v.mode==='objective',answerStatus=objective?(v.answer?'match':'review'):'self';
 const answerTitle=objective?(v.answer?(low?'こたえが あったね':'答えが一致したね'):(low?'こたえを みなおそう':'答えを読み比べよう')):v.mode==='writing'?'記述は自己確認':'考え方を確認';
 const answerHelp=objective?(v.answer?'問いに合う答えを選べたね。':'問いと選択肢をもう一度照らし合わせよう。'):v.mode==='writing'?'解答例・観点を見て、自分の言葉を確かめよう。内容は採点しません。':'考えが本文に支えられているか、解説を読んで確かめよう。';
 const label=ids=>ids.length?ids.map(id=>esc(id.slice(1))+'番').join('・'):'なし';
 let detail='';
 if(v.best){const b=v.best;detail='<div class="discovery-compare" aria-label="選んだ根拠と根拠例の比較"><div><span>自分が選んだ場所</span><strong>'+label(v.own)+'</strong></div><div><span>近い根拠例（'+(b.index+1)+' / '+v.alternatives+'）</span><strong>'+label(b.example)+'</strong></div><div><span>共通の場所</span><strong>'+label(b.shared)+'</strong></div><div><span>この例で未選択の場所</span><strong>'+label(b.missing)+'</strong></div><div><span>この例以外に選んだ場所</span><strong>'+label(b.additional)+'</strong></div></div><p class="muted discovery-note">一つの根拠例との比較です。他の妥当な読み方を否定するものではありません。</p>';}else detail='<p class="discovery-note">自分が選んだ場所：'+label(v.own)+'。根拠の組を一つに限定しません。</p>';
 return '<section class="discovery-result" aria-label="今回の発見"><h3>'+ (low?'こんかいの はっけん':'今回の発見')+'</h3><div class="discovery-result-grid"><article class="discovery-outcome" data-discovery-answer="'+answerStatus+'"><p class="eyebrow">'+(low?'こたえ':'答え・記述')+'</p><strong>'+esc(answerTitle)+'</strong><p>'+esc(answerHelp)+'</p></article><article class="discovery-outcome" data-discovery-evidence="'+esc(v.evidence)+'"><p class="eyebrow">'+(low?'てがかり':'根拠')+'</p><strong>'+esc(ev[0])+'</strong><p>'+esc(ev[1])+'</p></article></div>'+detail+'</section>';
}
const api={selectedIds,evidenceSets,compare,steps,memo,result};if(typeof module==='object'&&module.exports)module.exports=api;g.DokkaiDiscovery=api;
})(globalThis);
