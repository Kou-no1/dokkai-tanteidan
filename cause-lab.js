/* R08 cause and consequence bridge. */
(function(g){
'use strict';
const rows=[
['CA01','かさを ひらく','story',['あめが ふりはじめました。','みおは ぬれないように かさを ひらきました。','かさには ほしの えが ありました。'],'みおは なぜ かさを ひらいたの？',['ほしの えを みせるため','ぬれないように するため','かさを しまうため'],1,[[0,1],[1]],'あめで ぬれそう','ぬれないように かさを ひらく','1・2ばんの文から、ぬれないようにしたことが わかるよ。'],
['CA02','ほんを とどける','story',['ゆうは ほんを よみおえました。','そらが その ほんを よみたいと いいました。','ゆうは そらに よんでもらうため、ほんを わたしました。','ほんの ひょうしは あおでした。'],'ゆうが ほんを わたした わけは？',['そらに よんでもらうため','あおい ほんを かうため','ほんを かくすため'],0,[[1,2],[2]],'そらが よみたいと いった','ゆうが ほんを わたした','そらの ことばと ゆうの こうどうを つなげよう。'],
['CA03','おもいだした もちもの','story',['りんは げんかんで くつを はきました。','つくえの うえに わすれものが あると おもいだしました。','わすれものを とるため、へやへ もどりました。','そとは あかるく なっていました。'],'りんは なぜ へやへ もどったの？',['くつを かえるため','そとを みるため','わすれものを とるため'],2,[[1,2],[2]],'わすれものを おもいだした','へやへ もどった','もどる まえに おもいだしたことが てがかりだよ。'],
['CA04','みんなが よめる ように','story',['せんせいは うしろの せきの こが もじを よみにくそうに しているのを みました。','うしろからも よめるように、もじを おおきく かきました。','そのあと、こどもは うしろから もじを よむことが できました。'],'もじを おおきく した あと、どう なったの？',['こどもが うしろから もじを よめた','せんせいが いすを うごかした','もじが みえなく なった'],0,[[1,2],[2]],'うしろから よめるように もじを おおきく した','うしろから よめた','この おはなしでは、おおきく かいた あとの できごとが かいてあるよ。'],
['CA05','はなと ひかり','uncertain',['げつようび、まどの ちかくの はなが ひらきました。','おなじ ひ、そとの ひかりが つよく なりました。','ほかの ひや、べつの ばしょの はなは しらべていません。'],'この 文だけで、ひかりだけが はなが ひらいた わけだと いえる？',['いえる。おなじ ひだから','まだ いえない。ほかの じょうけんを しらべていないから','ひかりは はなと かんけいないと いえる'],1,[[0,1,2],[2]],'おなじ ひに ふたつの ことが おきた','ひかりだけが わけかは まだ わからない','いっしょに おきた ことだけでは、わけを ひとつに きめられないね。'],
['CA06','としょしつの にんずう','uncertain',['げつようび、としょしつに 10にん きました。','かようび、いりぐちに えを はると、15にん きました。','その 2にちだけの きろくで、ほかの ちがいは しらべていません。'],'えを はったことだけが、にんずうが ふえた わけだと いえる？',['いえる。5にん ふえたから','えは ぜったいに かんけいない','まだ いえない。ほかの ちがいも あるかもしれないから'],2,[[0,1,2],[2]],'えを はった ひは 5にん おおかった','えだけが わけかは まだ わからない','ふえた ことと、ふえた わけを きめることは べつだよ。']
];
const tasks=rows.map(([id,title,kind,lines,prompt,options,correct,evidence,from,to,explain])=>({id,title,kind,lines,prompt,options,correct,evidence,from,to,explain,primary:'L06',secondary:['L05','L07'],level:kind==='story'?'L2':'L3',home:kind==='story'?'おうちで「どうして？」「そのあと どうなった？」と たずねあおう。':'ふたつの ことが おなじ ときに おきたら、ほかの わけも あるか かんがえよう。'}));
function find(id){return tasks.find(q=>q.id===id)||null;}
function evaluate(q,selected,picked){if(!q||!Array.isArray(selected)||new Set(selected).size!==selected.length||selected.some(i=>!Number.isInteger(i)||i<0||i>=q.lines.length)||!Number.isInteger(picked)||picked<0||picked>=q.options.length)return null;const covered=q.evidence.some(set=>set.every(i=>selected.includes(i))),exact=q.evidence.some(set=>set.length===selected.length&&set.every(i=>selected.includes(i)));return {answer:picked===q.correct,covered,exact};}

const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function renderPaper(id,kind='problem'){
 const q=find(id);if(!q||!['problem','answer'].includes(kind))return '';
 const answer=kind==='answer',code='S13-'+q.id,story=q.kind==='story';
 const left=story?'わけ・はじめ':'わかった こと',right=story?'こうどう・そのあと':'まだ きめられない こと';
 let h='<article class="fp-paper ca-paper" data-ca-paper-kind="'+kind+'" data-ca-id="'+esc(q.id)+'"><div class="fp-head"><p>まなびたね ｜ 読解探偵団　どうして？ そのあと？</p><h1>'+esc(q.title)+'</h1><p>'+code+' ｜ '+(answer?'こたえ・おうちの人へ':'もんだい')+'</p></div>';
 if(!answer)h+='<p class="fp-name">ひづけ：＿＿月＿＿日　なまえ：＿＿＿＿＿＿＿＿</p><div class="ca-paper-steps"><span><b>1</b> 文に せんを ひく</span><span><b>2</b> こたえを えらぶ</span><span><b>3</b> ことばで つなぐ</span></div>';
 h+='<h2>文の てがかり</h2><div class="ca-paper-lines">'+q.lines.map((line,i)=>'<div class="ca-paper-line'+(answer&&q.evidence[0].includes(i)?' ca-paper-evidence':'')+'" data-ca-line="'+i+'"><b>'+(i+1)+'</b><span>'+esc(line)+'</span></div>').join('')+'</div><h2>'+esc(q.prompt)+'</h2><div class="ca-paper-options">'+q.options.map((o,i)=>'<div class="ca-paper-option'+(answer&&i===q.correct?' ca-paper-correct':'')+'" data-ca-choice="'+i+'"><b>'+(answer&&i===q.correct?'○':String.fromCharCode(65+i))+'</b><span>'+esc(o)+'</span></div>').join('')+'</div>';
 if(answer)h+='<h2>根拠と こたえを つなぐ</h2><p>てがかりの れい：'+q.evidence.map(set=>set.map(i=>i+1).join('・')+'ばん').join(' または ')+'</p><div class="ca-paper-bridge ca-paper-solution"><div><small>'+left+'</small><strong>'+esc(q.from)+'</strong></div><span aria-hidden="true">'+(story?'→':'？')+'</span><div><small>'+right+'</small><strong>'+esc(q.to)+'</strong></div></div><p>'+esc(q.explain)+'</p><h2>おうち・授業で ためす</h2><p>'+esc(q.home)+'</p><p class="ca-paper-adult">答えと根拠は別に確かめます。'+(story?'文のどこに理由や出来事があるか、指で示して話しましょう。':'同時に起きたことや前後の変化だけでは、原因は一つに決まりません。他の条件も考えましょう。')+' 自分の言葉で説明できれば、解答例と同じ表現でなくてもかまいません。</p>';
 else h+='<h2>わかった ことを かこう・はなそう</h2><div class="ca-paper-bridge ca-paper-blanks"><div><small>'+left+'</small><span class="ca-paper-writing"></span></div><span aria-hidden="true">'+(story?'→':'？')+'</span><div><small>'+right+'</small><span class="ca-paper-writing"></span></div></div><p class="ca-paper-reflect">□ 文から てがかりを みつけた　□ わけを ことばで つたえた</p>';
 return h+'<p class="fp-footer">'+code+' ｜ アプリの教材ID検索で同じ文を学べます。独自教材・教員レビュー前。'+(answer?'学力・能力を判定するものではありません。':'')+'</p></article>';
}

const api={tasks,find,evaluate,renderPaper,schemaVersion:1};if(typeof module==='object'&&module.exports)module.exports=api;g.CauseLab=api;
})(globalThis);
