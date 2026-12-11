/* まなびたね original reasoning roadmap. No third-party exercise material. */
(function(g){'use strict';
const stages=[
 {
  "id": "LG01",
  "band": "幼児",
  "grade": "幼児・年少",
  "title": "みて わける",
  "goals": [
   "同じ・違う",
   "ものと名前",
   "一つの特徴で分類"
  ],
  "lesson": "なかまは、おなじ ところを みつけると わけられるよ。",
  "example": "りんご と みかんは くだもの。くつは くだものでは ないね。",
  "questions": [
   {
    "id": "LG01-Q1",
    "prompt": "くだものの なかまは どれ？",
    "lines": [
     "🍎 りんご",
     "🍊 みかん",
     "👟 くつ"
    ],
    "options": [
     "りんご と くつ",
     "りんご と みかん",
     "みかん と くつ"
    ],
    "correct": 1,
    "evidence": [
     0,
     1
    ],
    "explain": "りんごと みかんは どちらも くだもの。くつは はくものだね。"
   },
   {
    "id": "LG01-Q2",
    "prompt": "おなじ かたちは どれ？",
    "lines": [
     "● まる",
     "▲ さんかく",
     "○ まる"
    ],
    "options": [
     "1ばん と 3ばん",
     "1ばん と 2ばん",
     "2ばん と 3ばん"
    ],
    "correct": 0,
    "evidence": [
     0,
     2
    ],
    "explain": "いろや ぬりかたが ちがっても、まるい かたちは おなじだよ。"
   }
  ]
 },
 {
  "id": "LG02",
  "band": "幼児",
  "grade": "幼児・年中",
  "title": "じゅんばん と ばしょ",
  "goals": [
   "前・後・上下",
   "出来事の順序",
   "一つの条件で探す"
  ],
  "lesson": "いつ・どこを あらわす ことばに ちゅうもくしよう。",
  "example": "はじめに くつを はく。つぎに そとへ でる。",
  "questions": [
   {
    "id": "LG02-Q1",
    "prompt": "さいごは どう なる？",
    "lines": [
     "はじめ：たねを まく",
     "つぎ：みずを やる",
     "さいご：めが でる"
    ],
    "options": [
     "たねを まく",
     "みずを やる",
     "めが でる"
    ],
    "correct": 2,
    "evidence": [
     2
    ],
    "explain": "「さいご」は めが でる ところだね。"
   },
   {
    "id": "LG02-Q2",
    "prompt": "はこ の なかに あるものは？",
    "lines": [
     "🍎 りんごは はこの なか",
     "⚽ ボールは はこの そと",
     "📕 ほんは つくえの うえ"
    ],
    "options": [
     "りんご",
     "ボール",
     "ほん"
    ],
    "correct": 0,
    "evidence": [
     0
    ],
    "explain": "「はこの なか」と いう ことばが てがかり。"
   }
  ]
 },
 {
  "id": "LG03",
  "band": "幼児",
  "grade": "幼児・年長",
  "title": "てがかりで しぼる",
  "goals": [
   "二つの条件",
   "否定",
   "わからないと伝える"
  ],
  "lesson": "ふたつの てがかりを どちらも たしかめよう。",
  "example": "おおきい、そして まるい。ふたつとも あうものを さがす。",
  "questions": [
   {
    "id": "LG03-Q1",
    "prompt": "おおきくて まるい ものは？",
    "lines": [
     "● おおきい まる",
     "○ ちいさい まる",
     "▲ おおきい さんかく"
    ],
    "options": [
     "1ばん",
     "2ばん",
     "3ばん"
    ],
    "correct": 0,
    "evidence": [
     0
    ],
    "explain": "おおきい と まるい の ふたつに あうのは 1ばん。"
   },
   {
    "id": "LG03-Q2",
    "prompt": "あおい いろ ではない くつは？",
    "lines": [
     "1ばん：あおい くつ",
     "2ばん：あかい くつ",
     "3ばん：あおい ぼうし"
    ],
    "options": [
     "1ばん",
     "2ばん",
     "3ばん"
    ],
    "correct": 1,
    "evidence": [
     1
    ],
    "explain": "あおくないことと、くつであることを たしかめよう。"
   }
  ]
 },
 {
  "id": "LG04",
  "band": "小学校",
  "grade": "小1",
  "title": "文の ほねぐみ",
  "goals": [
   "だれが・なにをする",
   "いつ・どこ",
   "順序を表す語"
  ],
  "lesson": "文の なかの「だれが」と「どうした」を つなごう。",
  "example": "あさ、さきが はなに みずを やった。だれが＝さき、したこと＝みずを やった。",
  "questions": [
   {
    "id": "LG04-Q1",
    "prompt": "だれが ほんを よんだの？",
    "lines": [
     "あさ、ゆうが ほんを よみました。",
     "となりで みおが えを かきました。"
    ],
    "options": [
     "みお",
     "ゆう",
     "せんせい"
    ],
    "correct": 1,
    "evidence": [
     0
    ],
    "explain": "1ばんの「ゆうが」と「よみました」が つながるね。"
   },
   {
    "id": "LG04-Q2",
    "prompt": "りくは 何を したの？",
    "lines": [
     "りくは こうえんで ボールを なげました。",
     "ともだちが ボールを うけとりました。"
    ],
    "options": [
     "ボールを なげた",
     "ほんを よんだ",
     "ボールを うけとった"
    ],
    "correct": 0,
    "evidence": [
     0
    ],
    "explain": "りくの したことは「なげました」。"
   }
  ]
 },
 {
  "id": "LG05",
  "band": "小学校",
  "grade": "小2",
  "title": "文を つなぐ",
  "goals": [
   "指示語",
   "理由と結果",
   "時間順序"
  ],
  "lesson": "つなぎことばの 前と あとを くらべよう。",
  "example": "雨がふった。だから、かさを さした。雨が 理由で、かさを さしたのが 行動。",
  "questions": [
   {
    "id": "LG05-Q1",
    "prompt": "「それ」は 何を さす？",
    "lines": [
     "ゆきは 赤い かさを 買いました。",
     "それを げんかんに おきました。"
    ],
    "options": [
     "げんかん",
     "赤い かさ",
     "ゆき"
    ],
    "correct": 1,
    "evidence": [
     0,
     1
    ],
    "explain": "前の文の「赤い かさ」を入れると意味が通るよ。"
   },
   {
    "id": "LG05-Q2",
    "prompt": "なぜ 窓を しめたの？",
    "lines": [
     "風が 強く なりました。",
     "だから、窓を しめました。"
    ],
    "options": [
     "風が 強くなったから",
     "窓を あけたから",
     "本を 読んだから"
    ],
    "correct": 0,
    "evidence": [
     0,
     1
    ],
    "explain": "「だから」の前に理由があるね。"
   }
  ]
 },
 {
  "id": "LG06",
  "band": "小学校",
  "grade": "小3",
  "title": "文の関係を読む",
  "goals": [
   "修飾語",
   "比較",
   "例と説明"
  ],
  "lesson": "何を説明する言葉か、どんな関係で文がつながるかを確かめる。",
  "example": "白い犬が走った。白いは犬の様子、走ったは犬の行動。",
  "questions": [
   {
    "id": "LG06-Q1",
    "prompt": "「大きな」が説明する言葉は？",
    "lines": [
     "庭で大きな犬が走った。",
     "小さな鳥が木にとまった。"
    ],
    "options": [
     "庭",
     "走った",
     "犬"
    ],
    "correct": 2,
    "evidence": [
     0
    ],
    "explain": "「大きな犬」とひとまとまりになる。"
   },
   {
    "id": "LG06-Q2",
    "prompt": "二つの文の関係は？",
    "lines": [
     "動物には体を守る工夫がある。",
     "例えば、カメはかたいこうらを持つ。"
    ],
    "options": [
     "具体例",
     "反対の意見",
     "結果だけ"
    ],
    "correct": 0,
    "evidence": [
     0,
     1
    ],
    "explain": "「例えば」の後は、前の説明を具体的に示す。"
   }
  ]
 },
 {
  "id": "LG07",
  "band": "小学校",
  "grade": "小4",
  "title": "段落の中心",
  "goals": [
   "中心文と補足",
   "対比",
   "理由と意見"
  ],
  "lesson": "段落の中心と、それを支える理由や例を分ける。",
  "example": "図書室を使いやすくしたい。なぜなら、本を探す時間を減らせるからだ。",
  "questions": [
   {
    "id": "LG07-Q1",
    "prompt": "段落の中心に近い文は？",
    "lines": [
     "地域の公園には休める場所が必要だ。",
     "たとえばベンチがあれば高齢者も休める。",
     "日よけがあれば暑い日にも休める。"
    ],
    "options": [
     "高齢者だけが公園を使う",
     "地域の公園には休める場所が必要だ",
     "暑い日には公園へ行かない"
    ],
    "correct": 1,
    "evidence": [
     0
    ],
    "explain": "後の二文は、休める場所が必要という考えを支える例。"
   },
   {
    "id": "LG07-Q2",
    "prompt": "二つの案の違いは？",
    "lines": [
     "A案は安く作れるが、完成まで時間がかかる。",
     "B案は費用が高いが、早く完成する。"
    ],
    "options": [
     "AもBも同じ費用",
     "Bは必ず失敗する",
     "費用と完成までの時間"
    ],
    "correct": 2,
    "evidence": [
     0,
     1
    ],
    "explain": "対比されているのは費用と時間。"
   }
  ]
 },
 {
  "id": "LG08",
  "band": "小学校",
  "grade": "小5",
  "title": "根拠から結論へ",
  "goals": [
   "事実と意見",
   "因果と前後",
   "要点の要約"
  ],
  "lesson": "結論を支える事実を探し、事実がどこまで結論を支えるか確かめる。",
  "example": "10人が回答した事実と、全員が賛成だという判断は別。",
  "questions": [
   {
    "id": "LG08-Q1",
    "prompt": "意見に当たるものは？",
    "lines": [
     "図書室の利用者は昨日20人だった。",
     "今日は30人だった。",
     "もっと本を増やすべきだ。"
    ],
    "options": [
     "昨日20人だった",
     "今日は30人だった",
     "もっと本を増やすべきだ"
    ],
    "correct": 2,
    "evidence": [
     2
    ],
    "explain": "「べきだ」は提案・意見。人数は記録された事実。"
   },
   {
    "id": "LG08-Q2",
    "prompt": "この記録だけでいえるのは？",
    "lines": [
     "ポスターを貼る前は利用者20人。",
     "貼った翌日は30人。",
     "他の条件は調べていない。"
    ],
    "options": [
     "貼った翌日に人数が増えた",
     "ポスターだけが原因だ",
     "利用者は必ず増え続ける"
    ],
    "correct": 0,
    "evidence": [
     0,
     1
    ],
    "explain": "前後の増加は確認できるが、原因の断定には比較などが必要。"
   }
  ]
 },
 {
  "id": "LG09",
  "band": "小学校",
  "grade": "小6",
  "title": "複数資料を読む",
  "goals": [
   "資料と主張",
   "条件整理",
   "反例・別の見方"
  ],
  "lesson": "資料ごとに分かることを整理し、結論に必要な条件をそろえる。",
  "example": "予算と必要数の両方を満たす案を選ぶ。",
  "questions": [
   {
    "id": "LG09-Q1",
    "prompt": "条件を満たすのは？",
    "lines": [
     "条件：10人分、予算1200円以内。",
     "A案：10人分、1300円。",
     "B案：12人分、1100円。"
    ],
    "options": [
     "A案",
     "B案",
     "どちらも満たさない"
    ],
    "correct": 1,
    "evidence": [
     0,
     2
    ],
    "explain": "Bは人数と予算の両方を満たす。"
   },
   {
    "id": "LG09-Q2",
    "prompt": "二つの資料を合わせると？",
    "lines": [
     "資料A：公園には水飲み場が2か所ある。",
     "資料B：そのうち1か所が工事中。"
    ],
    "options": [
     "使える水飲み場は2か所と断定できる",
     "水飲み場は全くない",
     "工事中でない水飲み場が1か所ある"
    ],
    "correct": 2,
    "evidence": [
     0,
     1
    ],
    "explain": "二つの資料を合わせると工事中でない場所が1か所と分かる。"
   }
  ]
 },
 {
  "id": "LG10",
  "band": "中学校",
  "grade": "中1",
  "title": "論証の構造",
  "goals": [
   "主張・理由・具体例",
   "接続関係",
   "定義"
  ],
  "lesson": "主張と、それを支える理由を分離する。",
  "example": "運動場を整備すべきだ（主張）。雨の後にも使いやすくなるからだ（理由）。",
  "questions": [
   {
    "id": "LG10-Q1",
    "prompt": "主張を直接支える理由は？",
    "lines": [
     "放課後の自習室を延長すべきだ。",
     "部活動後に学習できる時間が短い生徒がいるからだ。",
     "自習室には窓がある。"
    ],
    "options": [
     "窓があること",
     "延長すべきだという主張そのもの",
     "部活動後に学習時間が短い生徒がいること"
    ],
    "correct": 2,
    "evidence": [
     1
    ],
    "explain": "延長の必要性を説明するのは部活動後の時間の不足。"
   },
   {
    "id": "LG10-Q2",
    "prompt": "本文内の定義に合うものは？",
    "lines": [
     "ここでは『共有』を、複数の人が同じ資料を利用できることとする。",
     "Aの資料は一人だけが使える。",
     "Bの資料は三人が使える。"
    ],
    "options": [
     "Aだけ",
     "Bだけ",
     "どちらも共有ではない"
    ],
    "correct": 1,
    "evidence": [
     0,
     2
    ],
    "explain": "本文の定義をBの条件に当てはめる。"
   }
  ]
 },
 {
  "id": "LG11",
  "band": "中学校",
  "grade": "中2",
  "title": "条件と反例",
  "goals": [
   "必要・十分の入口",
   "一般化と反例",
   "例外"
  ],
  "lesson": "条件文は向きを変えると成り立つとは限らない。",
  "example": "合格者は全員提出済みでも、提出済みの人が全員合格とは限らない。",
  "questions": [
   {
    "id": "LG11-Q1",
    "prompt": "必ず成り立つのは？",
    "lines": [
     "会員は全員カードを持つ。",
     "カードは非会員にも配布されることがある。"
    ],
    "options": [
     "カードを持つ人は全員会員",
     "会員ならカードを持つ",
     "非会員は必ずカードを持たない"
    ],
    "correct": 1,
    "evidence": [
     0
    ],
    "explain": "条件の向きは会員→カード。逆は保証されない。"
   },
   {
    "id": "LG11-Q2",
    "prompt": "主張の反例になるのは？",
    "lines": [
     "主張：このクラスの全員が徒歩通学だ。",
     "Aさんは徒歩で通学する。",
     "Bさんは自転車で通学する。"
    ],
    "options": [
     "Bさん",
     "Aさん",
     "どちらも反例ではない"
    ],
    "correct": 0,
    "evidence": [
     0,
     2
    ],
    "explain": "全員という主張には、徒歩でない一例が反例になる。"
   }
  ]
 },
 {
  "id": "LG12",
  "band": "中学校",
  "grade": "中3",
  "title": "比較・批判・要約",
  "goals": [
   "論証の弱点",
   "調査の範囲",
   "対立意見の統合"
  ],
  "lesson": "主張を否定するだけでなく、根拠がどこまで届くかを点検する。",
  "example": "一つの学級の調査から全国の結論を出せるかを考える。",
  "questions": [
   {
    "id": "LG12-Q1",
    "prompt": "調査の限界は？",
    "lines": [
     "A校の1学級30人に質問した。",
     "24人が朝食を毎日取ると答えた。",
     "全国の高校生の8割は毎日朝食を取る、と発表した。"
    ],
    "options": [
     "30人中24人という計算が誤り",
     "全国へ一般化するには対象が狭い",
     "朝食という言葉が無意味"
    ],
    "correct": 1,
    "evidence": [
     0,
     2
    ],
    "explain": "標本が1学級なので全国の高校生を代表するとは限らない。"
   },
   {
    "id": "LG12-Q2",
    "prompt": "両者が一致していることは？",
    "lines": [
     "A：図書室を静かに使うことを重視し、会話は禁止したい。",
     "B：静かな環境は必要だが、相談できる場所も作りたい。"
    ],
    "options": [
     "会話を全面禁止すること",
     "相談場所は不要であること",
     "静かな学習環境を確保すること"
    ],
    "correct": 2,
    "evidence": [
     0,
     1
    ],
    "explain": "両者の共通目標と手段の違いを分ける。"
   }
  ]
 },
 {
  "id": "LG13",
  "band": "高校",
  "grade": "高1",
  "title": "抽象と具体",
  "goals": [
   "概念の定義",
   "抽象化",
   "言い換え"
  ],
  "lesson": "抽象的な言葉を具体例と往復させ、意味の範囲を確かめる。",
  "example": "選択肢の豊富さと、選択できる実質的な条件は異なる。",
  "questions": [
   {
    "id": "LG13-Q1",
    "prompt": "『実質的な選択』の例は？",
    "lines": [
     "筆者：選択肢があるだけではなく、使える条件が整うことを実質的な選択と呼ぶ。",
     "A：選択肢は十個あるが、どれも利用できない。",
     "B：選択肢は二個で、どちらも利用できる。"
    ],
    "options": [
     "B",
     "A",
     "両方とも実質的な選択ではない"
    ],
    "correct": 0,
    "evidence": [
     0,
     2
    ],
    "explain": "個数ではなく利用できる条件が定義の中心。"
   },
   {
    "id": "LG13-Q2",
    "prompt": "具体例が説明する内容は？",
    "lines": [
     "規則は状況によって同じ効果を生むとは限らない。",
     "同じ階段の設置でも、利用者によって使いやすさが異なる。"
    ],
    "options": [
     "階段はすべて禁止すべきだ",
     "同じ規則・設備でも条件により影響が異なる",
     "利用者は全員同じ条件だ"
    ],
    "correct": 1,
    "evidence": [
     0,
     1
    ],
    "explain": "具体例の共通構造を抽象的な主張に結びつける。"
   }
  ]
 },
 {
  "id": "LG14",
  "band": "高校",
  "grade": "高2",
  "title": "推論の妥当性",
  "goals": [
   "演繹・帰納・仮説",
   "必要十分条件",
   "相関と因果"
  ],
  "lesson": "前提から結論が必然的に導けるか、可能性にとどまるかを分ける。",
  "example": "すべてのAがBで、xがAならxはB。逆向きの推論は別。",
  "questions": [
   {
    "id": "LG14-Q1",
    "prompt": "前提から必ず導ける結論は？",
    "lines": [
     "全ての審査済み作品には番号がある。",
     "作品Xには番号がない。"
    ],
    "options": [
     "Xは未審査である",
     "Xは必ず不合格である",
     "番号は不要である"
    ],
    "correct": 0,
    "evidence": [
     0,
     1
    ],
    "explain": "審査済み→番号ありの対偶から未審査が導ける。"
   },
   {
    "id": "LG14-Q2",
    "prompt": "相関からいえることは？",
    "lines": [
     "ある調査で睡眠時間が長い群ほど平均得点が高かった。",
     "生活習慣や学習時間の違いは統制していない。"
    ],
    "options": [
     "睡眠を延ばせば誰でも得点が上がる",
     "睡眠は得点と無関係である",
     "関連は観察されたが因果は確定できない"
    ],
    "correct": 2,
    "evidence": [
     0,
     1
    ],
    "explain": "他の要因や逆向きの因果などを排除できていない。"
   }
  ]
 },
 {
  "id": "LG15",
  "band": "高校",
  "grade": "高3",
  "title": "複合的な論証",
  "goals": [
   "隠れた前提",
   "反論と再反論",
   "複数文・資料"
  ],
  "lesson": "結論に必要な未明示の前提や、反論に対する応答を検討する。",
  "example": "安価だから採用すべきだ、という主張には安全性や目的適合性などの前提が必要な場合がある。",
  "questions": [
   {
    "id": "LG15-Q1",
    "prompt": "論証に必要な前提は？",
    "lines": [
     "新方式は従来より安価である。",
     "よって、新方式を全面採用すべきだ。"
    ],
    "options": [
     "安価な方式は必ず危険だ",
     "費用以外の重要な条件も採用可能な水準を満たす",
     "従来方式は全く使えない"
    ],
    "correct": 1,
    "evidence": [
     0,
     1
    ],
    "explain": "費用の利点だけで採用を決めるには他条件の確認が必要。"
   },
   {
    "id": "LG15-Q2",
    "prompt": "再反論として適切なのは？",
    "lines": [
     "主張：校内の資料を電子化すべきだ。",
     "反論：通信障害時に閲覧できなくなる。",
     "提案：重要資料を端末に保存し、紙の予備も用意する。"
    ],
    "options": [
     "障害時の問題に備えて電子化を進める",
     "通信障害は存在しない",
     "資料はすべて廃棄する"
    ],
    "correct": 0,
    "evidence": [
     0,
     1,
     2
    ],
    "explain": "反論の懸念を認めた上で対策を示している。"
   }
  ]
 },
 {
  "id": "LG16",
  "band": "大学受験",
  "grade": "大学受験・標準",
  "title": "現代文の根拠と要旨",
  "goals": [
   "設問条件",
   "言い換え・選択肢吟味",
   "要旨・記述"
  ],
  "lesson": "選択肢を本文の範囲・因果・評価に照らして検証する。",
  "example": "本文が一部の条件を述べるだけなら、常に成り立つという選択肢は範囲を広げている。",
  "questions": [
   {
    "id": "LG16-Q1",
    "prompt": "筆者の主張に最も近いのは？",
    "lines": [
     "便利な仕組みは利用者の負担を減らす。",
     "ただし、使い方が理解できない人には新たな負担となりうる。",
     "導入時には、使える条件を整えることが重要だ。"
    ],
    "options": [
     "便利な仕組みは常に負担を減らす",
     "仕組みを廃止すべきだ",
     "便利さを生かすため利用条件の整備が必要だ"
    ],
    "correct": 2,
    "evidence": [
     0,
     1,
     2
    ],
    "explain": "利点と留保を含む結論が三文目に示される。"
   },
   {
    "id": "LG16-Q2",
    "prompt": "言い換えとして過不足がないのは？",
    "lines": [
     "記録は過去をそのまま再現するものではない。",
     "何を残すかという選択を経て、後の理解を支える。"
    ],
    "options": [
     "記録は選択を伴い、過去を理解する手がかりとなる",
     "記録は過去を完全に再現する",
     "記録は主観的なので価値がない"
    ],
    "correct": 0,
    "evidence": [
     0,
     1
    ],
    "explain": "再現の限界と理解を支える働きを両方残す。"
   }
  ]
 },
 {
  "id": "LG17",
  "band": "大学受験",
  "grade": "大学受験・難関",
  "title": "論旨の再構成",
  "goals": [
   "抽象概念の関係",
   "限定・譲歩",
   "反論を含む記述"
  ],
  "lesson": "筆者が何を認め、何を限定し、どんな結論に至るかを再構成する。",
  "example": "確かにA。しかしB。ゆえにAを捨てず、Bを条件として調整する。",
  "questions": [
   {
    "id": "LG17-Q1",
    "prompt": "論旨の構造は？",
    "lines": [
     "数値化は異なる対象を比較しやすくする。",
     "しかし、数値に含めなかった側面は比較から外れる。",
     "したがって数値の有用性を認めつつ、指標が捉えない側面を意識すべきだ。"
    ],
    "options": [
     "数値を全面否定する",
     "利点を認め、限界を踏まえた利用を求める",
     "数値だけで全てを判断する"
    ],
    "correct": 1,
    "evidence": [
     0,
     1,
     2
    ],
    "explain": "譲歩・限界・条件付き結論を保存した選択肢。"
   },
   {
    "id": "LG17-Q2",
    "prompt": "筆者が区別しているのは？",
    "lines": [
     "他者の意見を理解するとは、その人の立場から理由をたどることである。",
     "理解は同意を必然的に伴うものではない。"
    ],
    "options": [
     "理解と同意",
     "意見と無関心",
     "理由と感情だけ"
    ],
    "correct": 0,
    "evidence": [
     0,
     1
    ],
    "explain": "理解という行為と賛成する判断を切り分けている。"
   }
  ]
 },
 {
  "id": "LG18",
  "band": "大学受験",
  "grade": "大学受験・最難関",
  "title": "高度な論証・反証",
  "goals": [
   "概念の再定義・二項対立批判",
   "暗黙の前提と反証",
   "複数資料を統合する長文論述"
  ],
  "lesson": "抽象概念の定義域、論証の成立条件、反例、留保を検証して自分の言葉で再構成する。",
  "example": "公平＝全員に同じもの、という定義を目的や利用条件から検討し直す。",
  "questions": [
   {
    "id": "LG18-Q1",
    "prompt": "本文の結論の位置づけは？",
    "lines": [
     "同じ資源の配分を形式的公平と呼ぶ。",
     "しかし、必要条件が異なれば同じ配分が実質的な機会の差を生む。",
     "ゆえに形式的公平は重要でも、それだけでは実質的公平を保証しない。"
    ],
    "options": [
     "形式的公平を無価値とする",
     "実質的公平には資源が不要だとする",
     "形式的公平の価値を認めつつ十分性を否定する"
    ],
    "correct": 2,
    "evidence": [
     0,
     1,
     2
    ],
    "explain": "重要性と十分条件であることを区別している。"
   },
   {
    "id": "LG18-Q2",
    "prompt": "論証の弱点を最もよく示す反例は？",
    "lines": [
     "主張：公開された情報は誰にでも検証できる。",
     "前提：公開情報は閲覧制限がない。",
     "検証には専門知識や資料へのアクセスが必要な場合がある。"
    ],
    "options": [
     "公開され閲覧できるが、検証に必要な資料が入手できない場合",
     "非公開の情報が検証できない場合",
     "公開情報を専門家が検証できた場合"
    ],
    "correct": 0,
    "evidence": [
     0,
     1,
     2
    ],
    "explain": "閲覧可能性と検証可能性の混同を示す例。"
   }
  ]
 }
];
const bands=["幼児","小学校","中学校","高校","大学受験"];
const KEY='manabitane.logic-roadmap.preview.v1';
const ids=new Set(stages.flatMap(s=>s.questions.map(q=>q.id)));
function find(id){return stages.find(s=>s.id===id)||null;}
function evaluate(q,selected,picked){if(!q||!Array.isArray(selected)||!selected.length||new Set(selected).size!==selected.length||!selected.every(i=>Number.isInteger(i)&&i>=0&&i<q.lines.length)||!Number.isInteger(picked)||picked<0||picked>=q.options.length)return null;const covered=q.evidence.every(i=>selected.includes(i));return {answer:picked===q.correct,covered,exact:covered&&selected.length===q.evidence.length};}
function inspect(raw){if(raw===null)return {version:1,attempts:{}};const v=JSON.parse(raw);if(!v||v.version!==1||!v.attempts||Array.isArray(v.attempts)||typeof v.attempts!=='object'||Object.keys(v.attempts).some(id=>!ids.has(id)))throw Error('invalid logic records');for(const v1 of Object.values(v.attempts))if(!v1||typeof v1.answer!=='boolean'||typeof v1.exact!=='boolean'||Object.keys(v1).some(k=>!['answer','exact'].includes(k)))throw Error('invalid result');return v;}
function load(storage){try{return {data:inspect(storage.getItem(KEY)),locked:false,error:false};}catch{return {data:{version:1,attempts:{}},locked:true,error:false};}}
function record(store,storage,q,result){if(!ids.has(q.id)||!result)return false;const next={version:1,attempts:{...store.data.attempts,[q.id]:{answer:result.answer,exact:result.exact}}};store.data=next;if(store.locked)return false;try{storage.setItem(KEY,JSON.stringify(next));return true;}catch{store.error=true;return false;}}
function progress(s,data){const rs=s.questions.map(q=>data.attempts[q.id]).filter(Boolean);return {attempted:rs.length,matched:rs.filter(r=>r.answer&&r.exact).length,total:s.questions.length};}
function recommend(data){return stages.find(s=>progress(s,data).matched<s.questions.length)||null;}
const api={KEY,bands,stages,find,evaluate,inspect,load,record,progress,recommend};if(typeof module==='object'&&module.exports)module.exports=api;g.LogicLab=api;
})(globalThis);
