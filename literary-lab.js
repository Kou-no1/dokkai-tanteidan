/* Original literature evidence-link and writing revision practice. No stored answers. */
(function(g){'use strict';
const pairs=[
 {
  "id": "LT01",
  "source": "S13-T68",
  "question": "S13-T68-Q2",
  "title": "鉛筆の印の意味",
  "type": "伏線",
  "prompt": "律の楽譜の印が何のためだったか。印が出てくる場面と、意味が分かる場面をつなごう。",
  "labels": [
   "前半：律の印が出てくる",
   "後半：印の意味が分かる"
  ],
  "cards": [
   [
    "s8",
    "千夏は赤い三角の横に、小さく目の絵を描いた。"
   ],
   [
    "s2",
    "広げた紙には、休符のほかにも鉛筆の印がいくつもあった。"
   ],
   [
    "s1",
    "千夏はそこに赤鉛筆で小さな三角を描いた。"
   ],
   [
    "s6",
    "悠がほかの音を目印にできる場所や、手の動きを見られる場所にも付けてあった。"
   ]
  ],
  "answer": [
   1,
   3
  ],
  "options": [
   "律は自分だけ早く演奏するために印を付けた。",
   "律の印は、悠が出番の目印を見つけられるようにする工夫でもあった。",
   "楽譜の印は発表会の後に初めて付けられた。"
  ],
  "correct": 1,
  "explain": "2番では印の目的がまだ分からない。6番を読むと、悠の出番を支えるための工夫でもあったと分かる。千夏の赤い三角とは別の印だよ。"
 },
 {
  "id": "LT02",
  "source": "S13-T68",
  "question": "S13-T68-Q3",
  "title": "同じ言葉が変わって聞こえる",
  "type": "反復・対比",
  "prompt": "「最後だけじゃなくて、その前もね」。この言葉を聞いた初めの千夏と、後の千夏の考えを表す文を結ぼう。",
  "labels": [
   "前半：最初の千夏の考え",
   "後半：言葉を捉え直した考え"
  ],
  "cards": [
   [
    "s9",
    "最後の一音は、最後の一拍だけをきちんと数えれば作れるものではなかった。"
   ],
   [
    "s4",
    "途中の音は思ったよりそろっていたが、最後の一音だけが二つに割れて聞こえた。"
   ],
   [
    "s2",
    "千夏は、最後さえそろえば曲はきれいに終わるのに、と思いながら、演奏の位置に立った。"
   ],
   [
    "s12",
    "赤い三角と小さな目の絵が、折り目のすぐそばに並んでいた。"
   ]
  ],
  "answer": [
   2,
   0
  ],
  "options": [
   "最後をそろえることを諦めた。",
   "律と同じ言葉を言ったが、千夏の考えは全く変わっていない。",
   "最後の一拍だけでなく、その前から仲間と音や動きを合わせることが大切だと気づいた。"
  ],
  "correct": 2,
  "explain": "2番の心の声と9番の気づきを対比する。同じ言葉の繰り返しが、千夏の理解の変化を印象づけている。"
 },
 {
  "id": "LT03",
  "source": "S13-T69",
  "question": "S13-T69-Q2",
  "title": "白いページの小さな点",
  "type": "伏線",
  "prompt": "薄い鉛筆の点の意味を考えよう。点が見つかる文と、意味が明かされる文をつなごう。",
  "labels": [
   "前半：点を見つける",
   "後半：点の目的が分かる"
  ],
  "cards": [
   [
    "s3",
    "右側のページは白いままだった。"
   ],
   [
    "s6",
    "薄い点は、橋の高さを合わせるための目印だった。"
   ],
   [
    "s9",
    "二つの絵は継ぎ目のところで少しずれていた。"
   ],
   [
    "s5",
    "右のページにも、よく見ると、端にごく薄い鉛筆の点が一つあった。"
   ]
  ],
  "answer": [
   3,
   1
  ],
  "options": [
   "二人の絵をつなぐために、凪が高さの目印を付けた。",
   "直樹が描いた絵を消すための印だった。",
   "凪がスケッチブックを捨てるつもりだったことを示す印だった。"
  ],
  "correct": 0,
  "explain": "5番の小さな点が、6番の説明で二人の絵をつなぐ目印だったと分かる。白いページは共同制作を望んだことの手がかりにもなる。"
 },
 {
  "id": "LT04",
  "source": "S13-T69",
  "question": "S13-T69-Q3",
  "title": "冷たい風と人物の変化",
  "type": "情景描写",
  "prompt": "冷たい風が出てくる最初と最後の場面を、直樹の行動が書かれた文でつなごう。",
  "labels": [
   "最初：冷たい風と直樹の行動",
   "最後：同じような風と直樹の行動"
  ],
  "cards": [
   [
    "s11",
    "前にこの場所で感じた風と同じような風だったが、今日は顔をそむけずに川を見た。"
   ],
   [
    "s12",
    "直樹は、少しさびしかった。"
   ],
   [
    "s1",
    "その日の風はいつもより冷たく、直樹は橋の手すりに触れて、すぐに手を引っ込めた。"
   ],
   [
    "s5",
    "橋に差しかかると、手すりに沿って枯れ葉がいくつも引っかかっていた。"
   ]
  ],
  "answer": [
   2,
   0
  ],
  "options": [
   "風が暖かくなり、別れのさびしさも完全になくなった。",
   "同じような風でも、直樹は川を見て次の絵に向かえるようになった。さびしさは残っている。",
   "風は直樹と無関係で、人物の前後の描写を比べる必要はない。"
  ],
  "correct": 1,
  "explain": "1番と11番の風と行動を比べ、11・12番も読む。変わらない景色の中で人物の見方が変わったと読み取れる。冷たい風だけで心情を決めつけない。"
 }
];
const revisions=[
 {
  "id": "LR01",
  "source": "S13-T68",
  "question": "S13-T68-Q5",
  "title": "理由を具体的な根拠で補う",
  "type": "記述改善",
  "bad": "千夏はみんなと仲良くしたいと思ったから、二人に尋ねるようになった。",
  "prompt": "この記述を、問いが求める内容と本文の根拠に合わせて改善するには？",
  "options": [
   "仲良くしたいという言葉を何度も繰り返して字数を増やす。",
   "発表会の拍手について詳しく書くだけでよい。",
   "律が悠の出番の目印を工夫していたこと、自分が悠の様子を確かめていなかったこと、互いの数え方を確かめたかったことをつなぐ。"
  ],
  "correct": 2,
  "proof": [
   "s5",
   "s6",
   "s7"
  ],
  "explain": "元の記述には律と悠の会話で分かったことや、千夏が自分の考えを見直した理由がない。具体的な根拠を挙げ、尋ねる行動への変化につなげよう。"
 },
 {
  "id": "LR02",
  "source": "S13-T69",
  "question": "S13-T69-Q6",
  "title": "主題を決めつけない記述",
  "type": "記述改善",
  "bad": "二人は同じ絵を完成させ、直樹は別れが全くさびしくなくなった。橋は何も変わらない友情を表す。",
  "prompt": "本文の前後と設問の条件を考えると、どのような改善が必要？",
  "options": [
   "二人の絵にはずれが残ったことと、さびしさを抱えながら異なる景色を伝え合えると考えたことをつなぐ。",
   "別れが全くさびしくなくなったという部分を、もっと強い言葉にする。",
   "橋の形や長さだけを詳しく書き、人物の変化には触れない。"
  ],
  "correct": 0,
  "proof": [
   "s1",
   "s8",
   "s9",
   "s11",
   "s12"
  ],
  "explain": "9番には絵のずれが残り、12番にはさびしさも残っている。『全く』や『同じ絵』は本文を超えた断定。二人の見え方の違いを受け入れた変化を、題名の意味に結び付ける。"
 }
];
pairs.push(...[
 {
  "id": "LT05",
  "source": "S13-T70",
  "question": "S13-T70-Q4",
  "title": "見えない場所に残るもの",
  "type": "三つの根拠・心情変化",
  "prompt": "玲が灯籠の裏をどう捉え直したか。最初の考え、変化のきっかけ、後の行動をつなごう。",
  "labels": [
   "はじめの考え",
   "意味に気づく",
   "変化した行動"
  ],
  "cards": [
   [
    "s11",
    "玲は新しい紙の裏に、小さな鉛筆で今年の日付と二人の名前を書いた。"
   ],
   [
    "s5",
    "次の年の写真には鳥が一羽増え、その次の写真では山の下に小さな花が添えられていた。"
   ],
   [
    "s3",
    "外から見えるのは山の絵でしょう。裏は見なくてもいいじゃない。"
   ],
   [
    "s6",
    "誰かが直して、また灯りをともそうとした跡でもあった。"
   ],
   [
    "s12",
    "二人は、互いの店の方へ行って、灯籠を少し離れた場所から眺めた。"
   ]
  ],
  "answer": [
   2,
   3,
   0
  ],
  "options": [
   "外から見える絵だけが大切だという考えから、作り手の経験を伝える裏の記録にも意味があるという考えへ変わった。",
   "裏が汚れているので、古い灯籠を必ず捨てるべきだと思うようになった。",
   "新しい絵の美しさには全く関心がなくなった。"
  ],
  "correct": 0,
  "explain": "3番の考え、6番の修理跡の意味、11番の新しい記録という三つの根拠がつながる。見た目への関心が消えたのではなく、作り手の経験にも価値を見いだしたと読める。"
 },
 {
  "id": "LT06",
  "source": "S13-T71",
  "question": "S13-T71-Q4",
  "title": "説明する前に、待つ",
  "type": "三つの根拠・反復",
  "prompt": "紗良は何を大切にするようになった？ 最初に目指した展示と、二つの「待つ」行動をつなごう。",
  "labels": [
   "はじめの目標",
   "展示で待つ",
   "新しい公民館で待つ"
  ],
  "cards": [
   [
    "s14",
    "母の方に体を向け、鉛筆を置いたまま、次の言葉を待った。"
   ],
   [
    "s4",
    "壁に貼ると、部屋の色や服装の違いがよく分かった。"
   ],
   [
    "s10",
    "紗良は、写真の説明をしようとして口を開きかけたが、女の子が描き終わるまで待った。"
   ],
   [
    "s2",
    "みんなが面白いと思うものを集めて、見栄えのする展示にしたかった。"
   ],
   [
    "s13",
    "古い公民館のときと同じ木だったが、見る位置が変わって、幹の太い部分がよく見えた。"
   ]
  ],
  "answer": [
   3,
   2,
   0
  ],
  "options": [
   "相手の話を聞かずに、展示をもっと早く完成させたいと思うようになった。",
   "自分が伝えたいことだけでなく、相手が自分の見方を表す時間も大切にするようになった。",
   "自分で記録を残すことはよくないと考えるようになった。"
  ],
  "correct": 1,
  "explain": "2番の最初の目標と10・14番の待つ行動を比べる。自分の見方を持つことをやめたのではない。相手の発見や言葉を待ち、その見方も大切にするようになった。"
 }
]);
revisions.push(...[
 {
  "id": "LR03",
  "source": "S13-T70",
  "question": "S13-T70-Q7",
  "title": "二つの価値を両方説明する",
  "type": "記述改善",
  "bad": "祖母の灯籠には思い出があるので、古い紙は絶対に張り替えてはいけない。",
  "prompt": "祖母の言葉と結の灯籠の両方を根拠にするには、どのように直せばよい？",
  "options": [
   "祖母が古い紙を守りたいと言ったことだけを詳しく書く。",
   "昔のものを残すことがいつでも正しいという意見を加える。",
   "傷んだ紙は替えるという祖母の判断と、新しい灯籠でも前の町を伝えられるという結の例を結び付ける。"
  ],
  "correct": 2,
  "proof": [
   "s7",
   "s12"
  ],
  "explain": "祖母は使えない紙を替えると述べ、結は新しい灯籠で前の町の景色を伝えた。古い物を残すことだけが価値ではないという読み取りには、両方の根拠が必要だ。"
 },
 {
  "id": "LR04",
  "source": "S13-T71",
  "question": "S13-T71-Q6",
  "title": "写真から言えることの範囲",
  "type": "記述改善",
  "bad": "紗良は、祭りが楽しくなかったことに気づいたから、説明を書き直した。",
  "prompt": "本文にない断定を避け、指定された三つの根拠を使うには？",
  "options": [
   "父の話から写真と経験の違いを示し、二つの記録を比べ、写真だけで町のみんなの経験は決められないと説明する。",
   "写真があるので町の人は全員楽しんでいたと書き直す。",
   "祭りが楽しくなかった人がいたことだけを強く書く。"
  ],
  "correct": 0,
  "proof": [
   "s5",
   "s6",
   "s8"
  ],
  "explain": "写真を持っている父はその年の祭りを経験しておらず、同じ日の記録には異なる経験がある。楽しんだ人を否定するのではなく、写真から全員の経験は断定できないと説明する。"
 }
]);
const catalog=[...pairs,...revisions];
function find(id){return catalog.find(t=>t.id===id)||null;}
function resolve(passages,id){const task=find(id),p=task&&passages.find(p=>p.id===task.source),q=p&&p.questions.find(q=>q.id===task.question);if(!p||!q)return null;return {task,p,q};}
function place(t,slots,slot,card){if(!t?.cards||!Array.isArray(slots)||slots.length!==t.labels.length||!Number.isInteger(slot)||slot<0||slot>=t.labels.length||!Number.isInteger(card)||card<0||card>=t.cards.length)return null;if(slots.some(v=>v!==null&&(!Number.isInteger(v)||v<0||v>=t.cards.length)))return null;const next=slots.map(v=>v===card?null:v);next[slot]=card;return next;}
function evaluate(t,slots,picked){if(!t?.cards||!Array.isArray(slots)||slots.length!==t.labels.length||new Set(slots).size!==t.labels.length||slots.some(v=>!Number.isInteger(v)||v<0||v>=t.cards.length)||!Number.isInteger(picked)||picked<0||picked>=t.options.length)return null;const matches=t.answer.map((v,i)=>v===slots[i]);return {matches,linked:matches.every(Boolean),answer:picked===t.correct};}
function revise(t,picked){return t&&!t.cards&&Number.isInteger(picked)&&picked>=0&&picked<t.options.length?{answer:picked===t.correct}:null;}

/* Print extracts are literal quotations, with paragraph numbers. They provide
   sufficient context for the shorter exercises without reproducing a whole novel. */
const excerpts={
 LT01:[['s2','同じ班で木琴を担当する律は、楽譜を四つに折って持っていた。'],['s6','律の印は、音を速くそろえるためのものばかりではなかった。']],
 LT02:[['s2','うん。最後だけじゃなくて、その前もね'],['s8','三人の数え始める目印が少しずつ違っていたのである。'],['s8','最後の音を出す直前には互いの動きを見られるようにした。'],['s9','最後だけじゃなくて、その前もね']],
 LT03:[['s6','右側は、直樹に向こう岸から描いてほしかったんだ。ぼくの絵とつなげたくて。']],
 LT04:[['s11','直樹は、橋のまん中で見つけたものを、次の絵に残そうと思った。'],['s12','直樹は、少しさびしかった。それでも、その違いを話せることは、悪くないと思った。']],
 LR01:[['s5','ここから先、みんなの音が大きくなると、自分がいつ入ればいいのか分からなくなるんだ。'],['s5','ぼくの手が上がったら、悠も出番だよ。'],['s6','悠がほかの音を目印にできる場所や、手の動きを見られる場所にも付けてあった。'],['s6','千夏がずっと自分の楽譜だけを見ていた間、律は悠の様子を確かめていたのだ。'],['s7','最後の休み、三人で同じように数えられているかな。'],['s7','今度は、自分の数え方を先に言わず、二人に尋ねた。']],
 LR02:[['s1','六年生の直樹と凪は、放課後にそこへ寄り、交代で川の絵をかくことがあった。'],['s8','見る場所が違えば、見えるものも違うのだ。'],['s9','二つの絵は継ぎ目のところで少しずれていた。'],['s9','それでも、直樹には、どちらかの絵を消して合わせるよりも、二人の見え方が残っている方がいいように思えた。'],['s11','直樹は、橋のまん中で見つけたものを、次の絵に残そうと思った。'],['s12','直樹は、少しさびしかった。それでも、その違いを話せることは、悪くないと思った。']]
};
Object.assign(excerpts,{
 "LT05": [
  [
   "s2",
   "祖母はしばらくその場所を見てから、「裏を見てごらん」と言って、枠を玲の方に回した。"
  ],
  [
   "s6",
   "紙の色の濃さは、ただ古くなったためだけではなかった。"
  ],
  [
   "s13",
   "むしろ新しい面の鳥をもっと上手に描けたらよかった、とも思っていた。"
  ]
 ],
 "LT06": [
  [
   "s3",
   "「写真の方が、すぐに分かると思うけど。」"
  ],
  [
   "s11",
   "最初に思い描いた展示とは違ったが、その違いを面白いと思った。"
  ],
  [
   "s14",
   "けれども、母が話すことを聞いてから、自分の見つけた木のことも書こうと思った。"
  ]
 ],
 "LR03": [
  [
   "s7",
   "枠や紙が傷んで、使えなくなったら替えるよ。新しい絵を描きたい人もいるしね。昔のままにすることだけが大事じゃないよ。"
  ],
  [
   "s7",
   "今年は傷んだ一面だけを張り替え、残りの面は使えることになった。"
  ],
  [
   "s12",
   "前の家の近くにあった坂だよ。"
  ],
  [
   "s12",
   "結の灯籠は古い紙を使っていない。それでも、今の町と前の町をつなぐ灯りなのだと玲には思えた。"
  ]
 ],
 "LR04": [
  [
   "s5",
   "その年はぼく、遠くにいたんだ。写真はおじさんが撮ったものだよ"
  ],
  [
   "s6",
   "一つは「夏祭りの日、玄関の前で太鼓の音を聞いた」。もう一つは「玄関は人が多くて入りにくかった」。同じ日付の記録だった。"
  ],
  [
   "s6",
   "大勢の人が笑っている写真からは、玄関に入りにくかった人の姿は見えなかった。"
  ],
  [
   "s8",
   "紗良は説明を消し、「写真に写る夏祭りの舞台」と書き直した。"
  ]
 ]
});
const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const count=value=>Array.from(String(value??'').replace(/\s/gu,'')).length;
function extract(passages,id){const d=resolve(passages,id);if(!d)return null;const rows=excerpts[id];if(!rows||!rows.every(([sid,quote])=>d.p.segments.some(s=>s.id===sid&&s.text.includes(quote))))return null;return rows.map(([sid,quote])=>({sid,quote}));}
function paper(passages,id,kind='problem'){const d=resolve(passages,id),rows=extract(passages,id);if(!d||!rows||!['problem','answer'].includes(kind))return '';const {task:t,p,q}=d,e=escape,ans=kind==='answer',pair=!!t.cards,code='S13-'+id,letter=i=>String.fromCharCode(65+i),number=s=>e(s.slice(1));
 let h='<article class="fp-paper lit-paper" data-lit-kind="'+kind+'"><div class="fp-head"><p>まなびたね ｜ 読解探偵団　物語のてがかり研究室</p><h1>'+e(t.title)+'</h1><p>'+code+' ｜ 小'+p.grade+' ｜ '+e(t.type)+' ｜ '+(ans?'解答・解説':'問題用紙')+'</p></div>';
 if(!ans)h+='<p class="fp-name">日付：＿＿月＿＿日　名前：＿＿＿＿＿＿＿＿</p>';
 h+='<p><strong>出典（独自制作）</strong>　'+e(p.title)+'　'+e(p.id)+'</p><h2>本文の手がかり（抜粋）</h2><div class="lit-paper-extract">'+rows.map(r=>'<p data-lit-excerpt="'+r.sid+'"><b>'+number(r.sid)+'番</b>　'+e(r.quote)+'</p>').join('')+'</div><p class="fp-small">必要に応じて元の物語の全文も読もう。</p><h2>問い</h2><p>'+e(t.prompt)+'</p>';
 if(pair){h+='<h2>文カード</h2><div class="lit-paper-cards">'+t.cards.map(([sid,quote],i)=>'<div class="lit-paper-card" data-lit-card="'+i+'"><strong>'+letter(i)+' ｜ '+number(sid)+'番</strong><p>'+e(quote)+'</p></div>').join('')+'</div><div class="lit-paper-slots" data-lit-slots="'+t.labels.length+'">'+t.labels.map((label,i)=>'<div><strong>'+e(label)+'</strong><p>'+(ans?'<span data-lit-answer="slot">'+letter(t.answer[i])+'（'+number(t.cards[t.answer[i]][0])+'番）</span>':'カード：＿＿＿')+'</p></div>').join('<span aria-hidden="true">↔</span>')+'</div>';}
 else h+='<p><strong>もとの問い：</strong> '+e(q.prompt)+'</p><div class="lit-paper-original"><strong>改善前の記述例</strong><p>'+e(t.bad)+'</p></div>';
 h+='<h2>'+(pair?'読み取ったこと':'改善方法')+'</h2>';
 if(ans)h+='<p data-lit-answer="choice"><strong>'+letter(t.correct)+'</strong>　'+e(t.options[t.correct])+'</p><p class="lit-paper-explanation">'+e(t.explain)+'</p>';
 else h+='<div class="lit-paper-options">'+t.options.map((o,i)=>'<p><b>'+letter(i)+'</b>　'+e(o)+'</p>').join('')+'</div><p>選んだ答え：＿＿＿</p>';
 if(!pair){const w=q.rubric;if(ans)h+='<h2>書き直した例（'+count(w.sample)+'字）</h2><p data-lit-answer="sample">'+e(w.sample)+'</p><h2>見直しの観点</h2><ul class="lit-paper-checks">'+w.criteria.map(c=>'<li>'+e(c)+'</li>').join('')+'</ul>';else h+='<h2>自分で書き直す（'+w.min+'〜'+w.max+'字）</h2><div class="lit-paper-grid" style="--lit-cols:20">'+Array.from({length:w.max},(_,i)=>'<span class="lit-paper-cell"'+((i+1)%20===0?' data-count="'+(i+1)+'"':'')+'></span>').join('')+'</div>';}
 else if(!ans)h+='<h2>なぜそう考えた？</h2><div class="lit-paper-line"></div><div class="lit-paper-line"></div>';
 if(ans)h+='<p class="fp-small">解釈・記述は一例です。本文の根拠と設問の条件を満たす別の表現も認めましょう。</p>';
 return h+'<p class="fp-footer">'+code+' ｜ アプリの教材ID検索で復習。第三者教材レビュー前。</p></article>';
}

const api={pairs,revisions,catalog,find,resolve,place,evaluate,revise,extract,count,paper};if(typeof module==='object'&&module.exports)module.exports=api;g.LiteraryLab=api;
})(globalThis);
