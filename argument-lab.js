/* Reading arguments through literal evidence cards. No saved or external data. */
(function(g){'use strict';
const tasks=[
  {
    "id": "AR01",
    "source": "S13-T29",
    "question": "S13-T29-Q2",
    "title": "工夫と残る課題",
    "band": "小4・基礎",
    "type": "具体例の関係",
    "prompt": "係の仕事の案内を工夫したとき、何がよくなり、何がまだ問題だったのか。次の工夫につなごう。",
    "roles": [
      "最初の工夫でよくなったこと",
      "まだ残っている課題",
      "次に考えた工夫"
    ],
    "cards": [
      [
        "s6",
        "そのようなときは、仕事を始める前にすること、途中ですること、最後にすることを分け、順番が分かる絵をそえる方法がある。"
      ],
      [
        "s4",
        "すると、紙の近くに行かなくても、仕事の内容を確認できる子が増えた。"
      ],
      [
        "s7",
        "また、同じ道具でも、使う場面によって必要な工夫は変わる。"
      ],
      [
        "s5",
        "例えば、初めてその係を担当する子は、仕事の名前が読めても、どんな順番で何をすればよいか迷うかもしれない。"
      ]
    ],
    "answer": [
      1,
      3,
      0
    ],
    "why": [
      "文字を見やすくする工夫の成果が述べられている。",
      "読むことができても、仕事の順番までは分からない場合がある。",
      "順番を絵で表すという、残った課題への対応である。"
    ],
    "options": [
      "文字を大きくした工夫は全て失敗した。",
      "文字の見やすさという成果に加え、手順を伝える別の工夫も必要になる。",
      "どんな道具も必ず絵だけで説明するべきだ。"
    ],
    "correct": 1,
    "explain": "第2段落の成果を第3段落が取り消しているわけではない。「しかし」で別の困りごとを示し、絵による手順の説明を提案している。",
    "transfer": "最初の工夫・残る課題・次の工夫を、自分の言葉で一文ずつ説明してみよう。"
  },
  {
    "id": "AR02",
    "source": "S13-T64",
    "question": "S13-T64-Q4",
    "title": "模型で分かること・分からないこと",
    "band": "小6・標準",
    "type": "条件と限界",
    "prompt": "丸と線の図を使う目的、図だけでは分からないこと、誤った利用の例を整理しよう。",
    "roles": [
      "図を使う目的",
      "図からは求められないこと",
      "目的を取り違えた判断の例"
    ],
    "cards": [
      [
        "s8",
        "通路のつながりを示した図を渡された人が、線の短い方なら早く着けると考えたら、誤った判断につながるだろう。"
      ],
      [
        "s3",
        "実際に二十メートルある廊下は模型では十センチメートル、十メートルの廊下は五センチメートルになる。"
      ],
      [
        "s6",
        "どの場所からどの場所へ行けるかを考えるのが目的だからだ。"
      ],
      [
        "s6",
        "しかし、図の線の長さを測って、実際の廊下の距離や移動にかかる時間を求めることはできない。"
      ]
    ],
    "answer": [
      2,
      3,
      0
    ],
    "why": [
      "丸と線の図は通路のつながりを調べるために作っている。",
      "距離や時間を正確に表した図ではない。",
      "つながりの図から移動時間を判断しようとすると、図の表す範囲を超える。"
    ],
    "options": [
      "線が短ければ、必ず実際の移動時間も短い。",
      "距離を表さない図には何の価値もない。",
      "図の目的に合う問いには役立つが、距離や時間には別の情報が必要だ。"
    ],
    "correct": 2,
    "explain": "模型は目的に必要な情報を選んで表している。線の長さと実際の距離を混同せず、何が表されていないかも考える。",
    "transfer": "距離を調べたいときは、どんな情報を追加すればよいか説明してみよう。"
  },
  {
    "id": "AR03",
    "source": "S13-T72",
    "question": "S13-T72-Q4",
    "title": "反対意見にどう応えるか",
    "band": "小6・受験発展",
    "type": "反論と応答",
    "prompt": "反対する人の意見、筆者も認めている制約、筆者の応答を区別しよう。",
    "roles": [
      "想定される反対意見",
      "筆者が認める制約",
      "筆者の応答"
    ],
    "cards": [
      [
        "s8",
        "しかし、希望を全てかなえることと、異なる困りごとを考慮して仕組みを選ぶことは同じではない。"
      ],
      [
        "s7",
        "全員の希望に応えようとすれば、何も決められなくなってしまう"
      ],
      [
        "s9",
        "変更があればすぐに伝えられるという利点がある。"
      ],
      [
        "s7",
        "限られた時間や予算で仕組みを整える必要がある以上、あらゆる希望を一度に実現することは難しい。"
      ],
      [
        "s8",
        "ただし、係の人の人数や場所によっては、その案が実現できるかどうかを別に確かめなければならない。"
      ]
    ],
    "answer": [
      1,
      3,
      0
    ],
    "why": [
      "筆者が想定している反対意見の一部であり、筆者自身の結論ではない。",
      "時間や予算が限られている現実を筆者も認める。",
      "希望を全てかなえることと、困りごとを考慮することを区別して応えている。"
    ],
    "options": [
      "反対意見の一部を認めた上で、制約の中でも困りごとを考慮できると考えている。",
      "時間や予算に制約はないと反論している。",
      "全員の希望をかなえるまで変更を中止するよう主張している。"
    ],
    "correct": 0,
    "explain": "反対意見をただ否定せず、妥当な点を認めてから区別を示す論証である。8番末尾には、具体案の実現可能性を確かめる必要も書かれている。",
    "transfer": "筆者が認めた点と、それでも主張した点を「確かに……。しかし……。」でつなごう。"
  },
  {
    "id": "AR04",
    "source": "S13-T72",
    "question": "S13-T72-Q6",
    "title": "平均値が示す範囲",
    "band": "小6・受験発展",
    "type": "数値と根拠の限界",
    "prompt": "仮定の集計で示されたこと、比較条件の不明点、集計に入らない経験を区別しよう。",
    "roles": [
      "仮定の数値から分かること",
      "比較条件の不明点",
      "集計の対象外になる人"
    ],
    "cards": [
      [
        "s6",
        "使い方が分からず本を借りずに帰った人がいたとしても、その人は貸出時間の平均には入らない。"
      ],
      [
        "s5",
        "この数字から、その日に手続きを終えた人たちの平均時間には差があったといえる。"
      ],
      [
        "s10",
        "変更の多い情報は画面で知らせ、重要な持ち物は別の方法でも確認できるようにする案が考えられる。"
      ],
      [
        "s5",
        "けれども、同じ人が試したのか、借りる冊数は同じだったのか、途中で助けが必要だった人がいたのかは、この二つの数値だけでは分からない。"
      ],
      [
        "s6",
        "速さを調べることと、利用したい人が実際に利用できたかを調べることは、別の問いなのである。"
      ]
    ],
    "answer": [
      1,
      3,
      0
    ],
    "why": [
      "この架空の数値で言えるのは、手続きを終えた二つの集団の平均の差である。",
      "同じ条件で比べたかは、二つの平均値だけでは判断できない。",
      "途中で諦めた人がいれば、その人の経験は平均に含まれない。"
    ],
    "options": [
      "新方式では全員が二十秒ずつ短くなったと証明できる。",
      "平均時間の差は参考になるが、条件や集計外の人を確かめなければ全員に便利だとは言えない。",
      "平均値は何の情報にもならないので、調べる必要はない。"
    ],
    "correct": 1,
    "explain": "平均の差は個人ごとの変化や原因を保証しない。しかも、途中で諦めた人の経験は集計に含まれない。実際の調査結果ではなく、文章中の仮定の数値として扱おう。",
    "transfer": "本編の90〜130字記述に挑戦し、平均が表す範囲と二つの限界を説明しよう。"
  },
  {
    "id": "AR05",
    "source": "S13-T66",
    "question": "S13-T66-Q5",
    "title": "写真から？文章から？",
    "band": "小6・受験発展",
    "type": "二つの文章の比較",
    "prompt": "文章AとBの提案を、それぞれの主張と補う工夫に分けて整理しよう。",
    "roles": [
      "文章A：最初にすること",
      "文章A：不足を補う工夫",
      "文章B：最初にすること",
      "文章B：不足を補う工夫"
    ],
    "cards": [
      [
        "s6",
        "必要な写真や図を添え、説明のどの部分に対応するのかを示せば、読者は文章を確かめながら読み進められる。"
      ],
      [
        "s1",
        "学校の新聞を作るとき、私なら、まず写真を選ぶところから始めたい。"
      ],
      [
        "s7",
        "また、文章では実際に確かめた事実と、書き手が考えたことを区別したい。"
      ],
      [
        "s2",
        "写真を使うときは、いつ、どこで撮ったものなのかを説明し、写真からは分からないことを文章で補う必要がある。"
      ],
      [
        "s5",
        "私は学校新聞を作るなら、最初に伝えたい内容を短い文章にまとめたい。"
      ]
    ],
    "answer": [
      1,
      3,
      4,
      0
    ],
    "why": [
      "Aは写真を選ぶことを出発点にする。",
      "Aは写真で分からないことを文章で補う。",
      "Bは伝えたい内容を文章で整理することから始める。",
      "Bは文章だけでは伝わりにくい部分を写真や図で補う。"
    ],
    "options": [
      "Aは写真だけ、Bは文章だけを使うよう主張している。",
      "出発点は違うが、どちらも写真と文章を組み合わせて、読者に出来事を伝えようとしている。",
      "二人の考えは完全に同じで、出発点にも違いがない。"
    ],
    "correct": 1,
    "explain": "二人の主張の違いは出発点であり、写真と文章を組み合わせる点は共通している。AとBを単純な対立として読まないようにしよう。",
    "transfer": "それぞれの提案と共通点を80〜120字でまとめよう。",
    "writing": true
  },
  {
    "id": "AR06",
    "source": "S13-T67",
    "question": "S13-T67-Q5",
    "title": "広場の使い方を比べる",
    "band": "小5・発展",
    "type": "二つの文章の比較",
    "prompt": "二人の筆者が優先したいことと、もう一方の過ごし方への配慮を区別しよう。",
    "roles": [
      "文章A：優先したいこと",
      "文章A：もう一方への配慮",
      "文章B：優先したいこと",
      "文章B：もう一方への配慮"
    ],
    "cards": [
      [
        "s6",
        "ただし、静かに過ごす場所が必要だからといって、運動する場所をなくせばよいということではない。"
      ],
      [
        "s1",
        "学校の広場を使いやすくする計画を考えるとき、私は体を動かせる場所を確保することを重視したい。"
      ],
      [
        "s8",
        "実際に使い始めた後も、利用する人や場所の混み具合の変化を調べ、必要なら使い方を変えることが大切だ。"
      ],
      [
        "s5",
        "私は、広場に安心して静かに過ごせる場所を設けることから計画を考えたい。"
      ],
      [
        "s2",
        "ただし、広場全体を運動のためだけに使うべきだとは思わない。"
      ]
    ],
    "answer": [
      1,
      4,
      3,
      0
    ],
    "why": [
      "Aは活動できる場所の確保を出発点にする。",
      "Aも静かに過ごす人への配慮を述べている。",
      "Bは静かに過ごせる場所の確保を出発点にする。",
      "Bも運動する場所を残す必要を認めている。"
    ],
    "options": [
      "二人とも広場を一つの使い方に限定したい。",
      "Aは運動を禁止したいと考え、Bは運動だけを認めたいと考えている。",
      "先に重視することは違うが、どちらも異なる過ごし方を選べるようにしたい。"
    ],
    "correct": 2,
    "explain": "優先順位と最終的な目的を区別する。A・Bは、異なる過ごし方を認める点で共通している。利用者の声や安全を確かめ、使い始めた後にも見直す点は全文で確認しよう。",
    "transfer": "二人が最初に重視する点と計画方法の共通点を80〜120字でまとめよう。",
    "writing": true
  },
  {
    "id": "AR07",
    "source": "S13-T72",
    "question": "S13-T72-Q7",
    "title": "反対意見を踏まえて書く",
    "band": "小6・受験発展",
    "type": "譲歩・反論・条件",
    "prompt": "筆者の論証を、反対意見・認める制約・応答・実現の条件に分けよう。",
    "roles": [
      "想定される反対意見",
      "筆者も認める制約",
      "筆者の応答",
      "具体案を実現する条件"
    ],
    "cards": [
      [
        "s8",
        "ただし、係の人の人数や場所によっては、その案が実現できるかどうかを別に確かめなければならない。"
      ],
      [
        "s7",
        "限られた時間や予算で仕組みを整える必要がある以上、あらゆる希望を一度に実現することは難しい。"
      ],
      [
        "s9",
        "変更があればすぐに伝えられるという利点がある。"
      ],
      [
        "s8",
        "しかし、希望を全てかなえることと、異なる困りごとを考慮して仕組みを選ぶことは同じではない。"
      ],
      [
        "s7",
        "全員の希望に応えようとすれば、何も決められなくなってしまう"
      ]
    ],
    "answer": [
      4,
      1,
      3,
      0
    ],
    "why": [
      "想定する反対意見の一部で、筆者の結論ではない。",
      "予算や時間の制約があることは筆者も認めている。",
      "全ての希望を満たすことと困りごとへの配慮を区別する。",
      "提案を実際に導入できるかは人数や場所などの条件にもよる。"
    ],
    "options": [
      "制約があるなら、どのような工夫も不可能である。",
      "制約を認めた上で困りごとを考慮し、実現可能な方法を選ぶ必要がある。",
      "希望を全てかなえられると断定している。"
    ],
    "correct": 1,
    "explain": "反対意見を認める部分と、筆者の主張を分けて読む。さらに、具体案を実現するための条件を外さない。本文8番の具体案も確認してから書こう。",
    "transfer": "「確かに……。しかし……。例えば……。ただし……。」という流れで100〜150字にまとめよう。",
    "writing": true
  }
];
tasks.push(...[
 {
  "id": "AR08",
  "source": "S13-T72",
  "question": "S13-T72-Q1",
  "title": "具体例は何を説明する？",
  "band": "小6・受験発展",
  "type": "主張と具体例",
  "prompt": "筆者の考えを、図書室の新しい貸出方法の利点と困りごとにつなごう。",
  "roles": [
   "筆者の考え",
   "具体例：利点",
   "具体例：困りごと"
  ],
  "cards": [
   [
    "s4",
    "貸出方法が早くても、その前の段階で困ることがある。"
   ],
   [
    "s5",
    "この数字から、その日に手続きを終えた人たちの平均時間には差があったといえる。"
   ],
   [
    "s2",
    "便利さを考えるには、どのような人が、何をしたい場面なのかを確かめる必要がある。"
   ],
   [
    "s3",
    "使い方を知っていて、本を借りるだけの人にとっては、係の人が別の仕事をしていても手続きを進められる。"
   ],
   [
    "s9",
    "変更があればすぐに伝えられるという利点がある。"
   ]
  ],
  "answer": [
   2,
   3,
   0
  ],
  "why": [
   "人と目的によって便利さを考えるという主張。",
   "使い方を知る人にとっての利点。",
   "貸出の前に困る人もいるという具体例。"
  ],
  "options": [
   "図書室の例は、どの人にも同じ方法を使ってもらえばよいという主張を支える。",
   "新しい方法の利点と別の段階で困る場合を示し、人と目的によって便利さが違うと説明している。",
   "新しい方法に利点がないことを証明している。"
  ],
  "correct": 1,
  "explain": "2番の考えを3・4番の具体例が支える。利点を認めた上で、利用する人の状況や目的によって困ることもあると説明している。",
  "transfer": "主張と二つの具体例を「たとえば」「一方で」を使って説明しよう。"
 },
 {
  "id": "AR09",
  "source": "S13-T72",
  "question": "S13-T72-Q8",
  "title": "手段と目的を取り違えない",
  "band": "小6・受験発展",
  "type": "具体例・負担・結論",
  "prompt": "図書室と行事連絡の二つの例、負担を広く捉える理由、筆者の結論を整理しよう。",
  "roles": [
   "図書室：速さ以外の問い",
   "行事連絡：本当の目標",
   "理由：負担の範囲",
   "結論：何を続けるか"
  ],
  "cards": [
   [
    "s11",
    "利用する側の時間だけを数えることでは全体の負担を捉えられない。"
   ],
   [
    "s14",
    "誰の何を助けるための工夫かを問い続け、異なる経験を確かめながら見直すことが、より多くの人に役立つ仕組みを作ることにつながる。"
   ],
   [
    "s3",
    "待たずにすむ場合もある。"
   ],
   [
    "s6",
    "速さを調べることと、利用したい人が実際に利用できたかを調べることは、別の問いなのである。"
   ],
   [
    "s9",
    "そこで、紙をなくすことそれ自体を目標とするのではなく、必要な情報が必要なときに届くことを目標にしてはどうだろうか。"
   ]
  ],
  "answer": [
   3,
   4,
   0,
   1
  ],
  "why": [
   "手続きの速さだけでなく実際に利用できたかを考える。",
   "紙をなくす手段と情報を届ける目的を区別する。",
   "利用者だけでなく運営する人の負担も考える理由。",
   "目的を問い、経験を確かめて見直す結論。"
  ],
  "options": [
   "人の目的に合うかを確かめ、利用者・運営者の負担や経験を調べて方法を見直すことが大切だ。",
   "平均時間や紙を減らした数だけで便利さを判断すればよい。",
   "便利にするにはできる限り機能を増やせばよい。"
  ],
  "correct": 0,
  "explain": "6・9番の例を11番の理由と14番の結論につなぐ。速さや紙をなくすことは手段・目印であって目的ではない。運営者の負担や利用後の見直しも含めて考える。",
  "transfer": "四つの役割を使い、120〜180字で本文の主張を説明しよう。",
  "writing": true
 }
]);
function find(id){return tasks.find(t=>t.id===id)||null;}
function resolve(passages,id){const t=find(id),p=t&&Array.isArray(passages)&&passages.find(p=>p.id===t.source),q=p&&p.questions.find(q=>q.id===t.question);if(!p||!q||!t.cards.every(([sid,quote])=>p.segments.some(s=>s.id===sid&&s.text.includes(quote))))return null;return {t,p,q};}
const validCard=(t,i)=>Number.isInteger(i)&&i>=0&&i<t.cards.length;
function validSlots(t,a,complete=false){return !!t&&Array.isArray(a)&&a.length===t.roles.length&&a.every(i=>!complete&&i===null||validCard(t,i))&&new Set(a.filter(i=>i!==null)).size===a.filter(i=>i!==null).length;}
function place(t,a,slot,card){if(!validSlots(t,a)||!Number.isInteger(slot)||slot<0||slot>=t.roles.length||!validCard(t,card))return null;const next=a.map(i=>i===card?null:i);next[slot]=card;return next;}
function evaluate(t,a,choice){if(!validSlots(t,a,true)||!Number.isInteger(choice)||choice<0||choice>=t.options.length)return null;const roles=t.answer.map((v,i)=>v===a[i]);return {roles,linked:roles.every(Boolean),answer:choice===t.correct};}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const label=i=>String.fromCharCode(65+i);

function speaker(p,sid){if(!p.pairedTexts)return '';const i=p.sources.findIndex(d=>d.segmentIds.includes(sid));return i<0?'':'文章'+String.fromCharCode(65+i);}
function sourceGroups(p){if(!p.pairedTexts)return [{label:'本文',segments:p.segments}];return p.sources.map((d,i)=>({label:'文章'+String.fromCharCode(65+i),segments:d.segmentIds.map(id=>p.segments.find(s=>s.id===id)).filter(Boolean)}));}
function countText(v){return Array.from(String(v??'').replace(/\s/gu,'')).length;}
function writingModel(passages,id){const d=resolve(passages,id);if(!d?.t.writing||d.q.mode!=='writing'||!d.q.rubric)return null;return {prompt:d.q.prompt,...d.q.rubric,outline:d.q.outlinePrompts||[]};}

function paper(passages,id,kind='problem'){const d=resolve(passages,id);if(!d||!['problem','answer'].includes(kind))return '';const {t,p}=d,ans=kind==='answer',e=esc,code='S13-'+id,w=writingModel(passages,id);
 let h='<article class="fp-paper ar-paper" data-ar-task="'+e(id)+'" data-ar-kind="'+kind+'"><div class="fp-head"><p>まなびたね ｜ 読解探偵団　論証読解研究室</p><h1>'+e(t.title)+'</h1><p>'+code+' ｜ '+e(t.band)+' ｜ '+(ans?'解答・解説':'問題用紙')+'</p></div>';
 if(!ans)h+='<p class="fp-name">日付：＿＿月＿＿日　名前：＿＿＿＿＿＿＿＿</p>';
 h+='<p>本文（独自教材）：'+e(p.title)+'　'+e(p.id)+'</p><p>'+e(t.prompt)+'</p><h2>本文の根拠カード（抜粋）</h2><div class="ar-paper-cards">'+t.cards.map(([sid,quote],i)=>'<div class="ar-paper-card" data-ar-paper-card="'+i+'"><strong>'+label(i)+'　'+(speaker(p,sid)?e(speaker(p,sid))+'・':'')+e(sid.slice(1))+'番</strong><p>'+e(quote)+'</p></div>').join('')+'</div><p class="fp-small">番号は元の本文のまとまりです。必要なら全文も読みましょう。</p><h2>文の役割を整理する</h2><div class="ar-paper-roles">'+t.roles.map((r,i)=>'<div><strong>'+e(r)+'</strong><p>'+(ans?'<span data-ar-answer="role">'+label(t.answer[i])+'（'+(speaker(p,t.cards[t.answer[i]][0])?e(speaker(p,t.cards[t.answer[i]][0]))+'・':'')+e(t.cards[t.answer[i]][0].slice(1))+'番）</span>　'+e(t.why[i]):'カード：＿＿＿')+'</p></div>').join('')+'</div><h2>読み取ったこと</h2>';
 if(ans)h+='<p data-ar-answer="choice"><strong>'+label(t.correct)+'</strong>　'+e(t.options[t.correct])+'</p><p class="ar-paper-explanation">'+e(t.explain)+'</p><p class="fp-small">根拠の役割と読み取りを別に確認しましょう。</p>';else h+='<div class="ar-paper-options">'+t.options.map((o,i)=>'<p><strong>'+label(i)+'</strong>　'+e(o)+'</p>').join('')+'</div><p>答え：＿＿＿</p>'+(w?'':'<h2>理由を自分の言葉で</h2><div class="ar-paper-line"></div><div class="ar-paper-line"></div>');
 if(w){h+='<h2>記述チャレンジ</h2><p>'+e(w.prompt)+'</p>';if(ans){h+='<p data-ar-answer="sample">'+e(w.sample)+'</p><ul class="ar-paper-criteria">'+w.criteria.map(c=>'<li>'+e(c)+'</li>').join('')+'</ul><p class="fp-small">表現は一例。本文の根拠に基づく別の書き方も認める。</p>';}else{h+='<p class="fp-small">元の本文を読み直してから書こう。構成メモ：'+w.outline.map(e).join(' ／ ')+'</p><div class="ar-paper-grid" style="--ar-cols:20">'+Array.from({length:w.max},(_,i)=>'<span class="ar-paper-cell"'+((i+1)%20===0?' data-count="'+(i+1)+'"':'')+'></span>').join('')+'</div>';}}
 return h+'<p class="fp-footer">'+code+' ｜ 教材IDから同じ練習へ。第三者教材レビュー前。</p></article>';}
const api={tasks,find,resolve,validSlots,place,evaluate,paper,speaker,sourceGroups,countText,writingModel};if(typeof module==='object'&&module.exports)module.exports=api;g.ArgumentLab=api;
})(globalThis);
