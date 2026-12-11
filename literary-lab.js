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
const catalog=[...pairs,...revisions];
function find(id){return catalog.find(t=>t.id===id)||null;}
function resolve(passages,id){const task=find(id),p=task&&passages.find(p=>p.id===task.source),q=p&&p.questions.find(q=>q.id===task.question);if(!p||!q)return null;return {task,p,q};}
function place(t,slots,slot,card){if(!t?.cards||!Array.isArray(slots)||slots.length!==2||!Number.isInteger(slot)||slot<0||slot>1||!Number.isInteger(card)||card<0||card>=t.cards.length)return null;if(slots.some(v=>v!==null&&(!Number.isInteger(v)||v<0||v>=t.cards.length)))return null;const next=slots.map(v=>v===card?null:v);next[slot]=card;return next;}
function evaluate(t,slots,picked){if(!t?.cards||!Array.isArray(slots)||slots.length!==2||new Set(slots).size!==2||slots.some(v=>!Number.isInteger(v)||v<0||v>=t.cards.length)||!Number.isInteger(picked)||picked<0||picked>=t.options.length)return null;const matches=t.answer.map((v,i)=>v===slots[i]);return {matches,linked:matches.every(Boolean),answer:picked===t.correct};}
function revise(t,picked){return t&&!t.cards&&Number.isInteger(picked)&&picked>=0&&picked<t.options.length?{answer:picked===t.correct}:null;}
const api={pairs,revisions,catalog,find,resolve,place,evaluate,revise};if(typeof module==='object'&&module.exports)module.exports=api;g.LiteraryLab=api;
})(globalThis);
