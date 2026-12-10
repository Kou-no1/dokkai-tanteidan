/* S13 original reading relationship practice. No saved or external data. */
(function(g){
'use strict';
const types=[
{id:'reference',title:'指示語をつなぐ',desc:'「これ・それ」が何を指すか確かめる',skill:'指示語',icon:'↔'},
{id:'connect',title:'文と文をつなぐ',desc:'接続語で文の関係を整理する',skill:'接続語',icon:'→'},
{id:'emotion',title:'心情の変化をたどる',desc:'出来事・気持ち・根拠をつなぐ',skill:'心情',icon:'心'},
{id:'structure',title:'文章の組み立てを見抜く',desc:'主張・理由・具体例を分ける',skill:'構成',icon:'▤'}
];
const cases=[
{id:'RM01',type:'reference',grade:'基礎',title:'図書室の本',lines:['りなは、図書室で星の図鑑を借りました。','その図鑑を家で弟と読みました。','弟は月の写真を気に入りました。'],prompt:'「その図鑑」が指すものを選び、文の意味を確かめよう。',cards:['星の図鑑','月の写真','弟'],slots:[{label:'指しているもの',answer:0,why:'1文目の「星の図鑑」を受けている。' }],links:[],after:'「星の図鑑を家で弟と読みました」と置き換えると意味が通る。',hint:'指示語の前の文を読もう。'},
{id:'RM02',type:'reference',grade:'標準',title:'水やりの工夫',lines:['植木鉢を日陰に移し、土が乾いたら水をやることにした。','この工夫で、水やりの回数を減らせた。','鉢には小さな名札もつけた。'],prompt:'「この工夫」が指す内容はどこまでか、二つの行動を選ぼう。',cards:['鉢を日陰に移す','土が乾いたら水をやる','小さな名札をつける'],slots:[{label:'工夫①：先の行動',answer:0,why:'「日陰に移し」が一つ目。'},{label:'工夫②：水やりの条件',answer:1,why:'「土が乾いたら水をやる」が二つ目。'}],links:['そして'],after:'指示語は一語だけでなく、前の文全体や複数の行動を受けることもある。',hint:'1文目の読点の前後に注目。'},
{id:'RM03',type:'connect',grade:'基礎',title:'遠足の日',lines:['朝から雨が降っていた。','しかし、集合するころには晴れた。'],prompt:'「しかし」の前と後の内容を整理しよう。',cards:['晴れた','雨が降っていた','同じ内容を言い換えた'],slots:[{label:'前の文',answer:1,why:'雨が降っていたことを述べている。'},{label:'後の文',answer:0,why:'晴れたことを述べている。'}],links:['しかし（反対の展開）'],after:'「しかし」は前の内容と対照的な展開を示す。',hint:'「しかし」の前後で天気が変わったよ。'},
{id:'RM04',type:'connect',grade:'標準',title:'風の強い朝',lines:['風が強かった。','そのため、校庭の掲示板が倒れた。','先生たちは掲示板を片付けた。'],prompt:'「そのため」が結ぶ原因と結果を選ぼう。',cards:['掲示板が倒れた','風が強かった','先生たちが片付けた'],slots:[{label:'原因',answer:1,why:'最初の文の風の強さが原因。'},{label:'結果',answer:0,why:'「そのため」の直後が結果。'}],links:['そのため'],after:'原因と結果を逆にしない。後の行動を直接の結果と混同しない。',hint:'何が起きたから、何が起きた？'},
{id:'RM05',type:'emotion',grade:'基礎',title:'発表の前と後',lines:['発表の前、まいは「うまく話せるかな」と心配した。','友達が「ゆっくりでいいよ」と声をかけた。','発表を終え、まいは「最後まで話せてうれしい」と笑った。'],prompt:'本人が言葉で表した気持ちを、出来事の順に並べよう。',cards:['うれしい','友達の声かけと発表','心配','怒り'],slots:[{label:'発表前の気持ち',answer:2,why:'「うまく話せるかな」と心配した。'},{label:'間にあったこと',answer:1,why:'友達が声をかけ、発表した。'},{label:'発表後の気持ち',answer:0,why:'「最後まで話せてうれしい」と言った。'}],links:['声かけ・発表へ','発表を終えて'],after:'気持ちを決めつけず、本文の言葉と出来事から変化を説明しよう。',hint:'本人の言葉と、友達の行動を分けよう。'},
{id:'RM06',type:'emotion',grade:'標準',title:'なくしたカード',lines:['けんは大切なカードが見つからず、「なくしたかも」と不安になった。','妹が机の下を指さすと、そこにカードがあった。','けんは「見つかってほっとした」と言った。'],prompt:'気持ちを変えた出来事を間に置こう。',cards:['不安','カードが見つかった','安心','妹がカードを捨てた'],slots:[{label:'はじめの気持ち',answer:0,why:'「不安になった」と明記されている。'},{label:'変化のきっかけ',answer:1,why:'机の下からカードが見つかった。'},{label:'後の気持ち',answer:2,why:'「ほっとした」が安心を表す。'}],links:['きっかけ','その後'],after:'人物の心情を説明するときは「何があって、どの言葉からそう考えたか」を示そう。',hint:'「なくしたかも」と「ほっとした」の間を読もう。'},
{id:'RM07',type:'structure',grade:'標準',title:'花壇を守ろう',lines:['学校の花壇には、歩く場所を示す札が必要だと思う。','なぜなら、花が植わっている場所に入ってしまう人がいるからだ。','たとえば、休み時間に花壇を横切る子を見かけた。'],prompt:'筆者の主張、それを支える理由、具体例を整理しよう。',cards:['休み時間に花壇を横切る子を見かけた','歩く場所を示す札が必要','花が植わっている場所に入ってしまう人がいる'],slots:[{label:'主張（どうしたい）',answer:1,why:'「必要だと思う」が筆者の主張。'},{label:'理由（なぜ）',answer:2,why:'「なぜなら」で理由を示している。'},{label:'具体例（たとえば）',answer:0,why:'実際に見かけた場面が理由の例。'}],links:['なぜなら','たとえば'],after:'主張を読むときは、理由と具体例を区別すると要旨をまとめやすくなる。',hint:'「思う」「なぜなら」「たとえば」が目印。'},
{id:'RM08',type:'structure',grade:'発展',title:'読みやすい案内',lines:['図書室の案内には、文字だけでなく絵も添えるとよい。','文字を読むことに慣れていない人にも、場所や使い方が伝わりやすくなるからだ。','返却場所に本と矢印の絵を添える方法がある。','つまり、案内には利用する人に合わせた工夫が大切だ。'],prompt:'主張・理由・具体例・まとめを、本文の順に分けよう。',cards:['利用する人に合わせた工夫が大切','返却場所に本と矢印の絵を添える','文字に慣れていない人にも伝わりやすくなる','案内に絵も添えるとよい'],slots:[{label:'主張',answer:3,why:'筆者が提案する工夫。'},{label:'理由',answer:2,why:'絵を添えることで期待できること。'},{label:'具体例',answer:1,why:'返却場所の案内の具体的な方法。'},{label:'まとめ',answer:0,why:'「つまり」で全体の考えをまとめている。'}],links:['なぜ','具体的には','まとめると'],after:'具体例は筆者の主張そのものではない。全体を支える関係に注目しよう。',hint:'最後の「つまり」は、前の内容をまとめる言葉。'}
];
function find(id){return cases.find(q=>q.id===id)||null;}
function evaluate(q,assignments){
 if(!q||!Array.isArray(assignments)||assignments.length!==q.slots.length||assignments.some(i=>!Number.isInteger(i)||i<0||i>=q.cards.length)||new Set(assignments).size!==assignments.length)return null;
 const results=q.slots.map((s,i)=>s.answer===assignments[i]);return {results,all:results.every(Boolean)};
}
function put(q,assignments,slot,card){
 if(!q||!Array.isArray(assignments)||assignments.length!==q.slots.length||!Number.isInteger(slot)||slot<0||slot>=q.slots.length||!Number.isInteger(card)||card<0||card>=q.cards.length)return null;
 const a=assignments.map(x=>x===card?null:x);a[slot]=card;return a;
}
const api={schemaVersion:1,types,cases,find,evaluate,put};if(typeof module==='object'&&module.exports)module.exports=api;g.ReadingMap=api;
})(globalThis);
