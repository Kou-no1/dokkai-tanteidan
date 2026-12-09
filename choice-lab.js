/* S13: original choice-comparison exercises; classification is an instructional aid, not an official taxonomy. */
(function(g){'use strict';
const TYPES=[
  {
    "id": "addition",
    "name": "本文にない付け足し",
    "short": "付け足し",
    "rule": "本文にない目的・理由・事実を決めつけていないか。",
    "example": [
      "本を三冊借りた。",
      "試験勉強のために三冊借りた。"
    ],
    "why": "借りた目的は本文だけでは分からない。",
    "alternatives": [
      "reverse",
      "subject"
    ]
  },
  {
    "id": "reverse",
    "name": "原因と結果の逆転",
    "short": "逆転",
    "rule": "何がきっかけで、何が起きたのかを確かめる。",
    "example": [
      "風が強くなったので窓を閉めた。",
      "窓を閉めたので風が強くなった。"
    ],
    "why": "風が強いことが原因、窓を閉めたことが結果。",
    "alternatives": [
      "generalize",
      "example"
    ]
  },
  {
    "id": "subject",
    "name": "主語のすり替え",
    "short": "主語",
    "rule": "だれがしたことか、だれの意見かを対応させる。",
    "example": [
      "美咲が絵を描き、亮が色をぬった。",
      "亮が絵を描き、美咲が色をぬった。"
    ],
    "why": "二人の行動が入れ替わっている。",
    "alternatives": [
      "reverse",
      "generalize"
    ]
  },
  {
    "id": "generalize",
    "name": "範囲の広げすぎ",
    "short": "広げすぎ",
    "rule": "一部・今回・条件付きの説明が、全部・必ず・いつもに変わっていないか。",
    "example": [
      "この二日間は雨が降った。",
      "この町では毎日必ず雨が降る。"
    ],
    "why": "二日間の記録を毎日に広げる根拠はない。強い表現自体が誤りとは限らない。",
    "alternatives": [
      "reverse",
      "example"
    ]
  },
  {
    "id": "partial",
    "name": "一部だけ正しい",
    "short": "一部だけ",
    "rule": "前半だけで決めず、後半や条件にも本文と違う部分がないか確かめる。",
    "example": [
      "入場は無料だが予約が必要。",
      "入場は無料で予約も必要ない。"
    ],
    "why": "無料は合っているが、予約が必要という条件に反する。",
    "alternatives": [
      "subject",
      "reverse"
    ]
  },
  {
    "id": "example",
    "name": "主張と具体例の混同",
    "short": "主張と例",
    "rule": "筆者が一番伝えたいことと、それを説明する一つの例を区別する。",
    "example": [
      "道具は相手に合わせて工夫する。例えば、大きな文字の表示だ。",
      "筆者が一番伝えたいことは文字を大きくすることだけだ。"
    ],
    "why": "大きな文字は一例。主張全体は相手に合わせること。",
    "alternatives": [
      "subject",
      "reverse"
    ]
  }
];
const passages=[
  {
    "id": "S13-T23",
    "grade": 4,
    "level": 2,
    "title": "放課後の花壇",
    "genre": "物語",
    "course": "choice-lab",
    "difficulty": "選択肢を見抜く練習",
    "segments": [
      {
        "id": "s1",
        "text": "放課後、遥は校庭の花壇に向かった。"
      },
      {
        "id": "s2",
        "text": "花壇では、まだ土が湿っていた。"
      },
      {
        "id": "s3",
        "text": "遥はじょうろを片付け、花壇の名前札を整えた。"
      },
      {
        "id": "s4",
        "text": "その後、教室に戻り、図書係の仕事を始めた。"
      }
    ],
    "questions": [
      {
        "id": "S13-T23-Q1",
        "skill": "行動",
        "prompt": "本文から確かめられる遥の行動はどれか。",
        "options": [
          "花壇に向かい、じょうろを片付けて名前札を整えた。",
          "先生にほめられるために名前札を整えた。",
          "教室に戻らず、花壇に残った。"
        ],
        "correct": 0,
        "reasons": [
          "1番と3番にある行動と一致する。",
          "ほめられるためという目的は本文にない。",
          "4番では教室に戻っている。"
        ],
        "evidence": [
          [
            "s1",
            "s3"
          ]
        ],
        "hint": "行動と、書かれていない目的を区別しよう。",
        "explanation": "1番と3番にある行動と一致する。 ほめられるためという目的は本文にない。",
        "mode": "objective",
        "review": "内部作問・第三者確認待ち",
        "curriculum": "C 読むこと（対応案・部分練習）",
        "currentRef": "C(1)イ",
        "trap": {
          "type": "addition",
          "target": 1
        }
      },
      {
        "id": "S13-T23-Q2",
        "skill": "行動",
        "prompt": "遥が教室に戻った後にしたことはどれか。",
        "options": [
          "友達に頼まれたので図書係の仕事を始めた。",
          "図書係の仕事を始めた。",
          "じょうろを片付けた。"
        ],
        "correct": 1,
        "reasons": [
          "友達に頼まれたという説明はない。",
          "4番に図書係の仕事を始めたとある。",
          "じょうろの片付けは教室に戻る前。"
        ],
        "evidence": [
          [
            "s4"
          ]
        ],
        "hint": "4番に書いてあることだけを確かめよう。",
        "explanation": "4番に図書係の仕事を始めたとある。 友達に頼まれたという説明はない。",
        "mode": "objective",
        "review": "内部作問・第三者確認待ち",
        "curriculum": "C 読むこと（対応案・部分練習）",
        "currentRef": "C(1)イ",
        "trap": {
          "type": "addition",
          "target": 0
        }
      }
    ],
    "source": "独自制作・架空の場面／資料",
    "review": "内部作問・第三者レビュー待ち",
    "rights": "第三者素材なし・公開／販売権利確認待ち"
  },
  {
    "id": "S13-T24",
    "grade": 4,
    "level": 2,
    "title": "返却箱の置き場所",
    "genre": "説明文",
    "course": "choice-lab",
    "difficulty": "選択肢を見抜く練習",
    "segments": [
      {
        "id": "s1",
        "text": "昼休みの終わりに、本を返す人が集まって通路が混み合った。"
      },
      {
        "id": "s2",
        "text": "そこで、図書係は返却箱を通路の奥から入口の横へ移した。"
      },
      {
        "id": "s3",
        "text": "また、返却する本の場所を示す札が小さく、迷う人がいた。"
      },
      {
        "id": "s4",
        "text": "そのため、札を大きくして箱の正面に取り付けた。"
      }
    ],
    "questions": [
      {
        "id": "S13-T24-Q1",
        "skill": "理由",
        "prompt": "返却箱を移したきっかけは何か。",
        "options": [
          "返却箱を移したことが原因で通路が混み合った。",
          "本を返す人が集まって通路が混んだから。",
          "本を借りる人が全員いなくなったから。"
        ],
        "correct": 1,
        "reasons": [
          "原因と結果が逆。箱を移す前に混雑していた。",
          "1番が原因、2番が対応。",
          "借りる人がいなくなった記述はない。"
        ],
        "evidence": [
          [
            "s1",
            "s2"
          ]
        ],
        "hint": "「そこで」の前と後をつなごう。",
        "explanation": "1番が原因、2番が対応。 原因と結果が逆。箱を移す前に混雑していた。",
        "mode": "objective",
        "review": "内部作問・第三者確認待ち",
        "curriculum": "C 読むこと（対応案・部分練習）",
        "currentRef": "C(1)ア",
        "trap": {
          "type": "reverse",
          "target": 0
        }
      },
      {
        "id": "S13-T24-Q2",
        "skill": "構成",
        "prompt": "札を大きくした経緯を正しく表すのはどれか。",
        "options": [
          "札を大きくしたため、返す人が迷うようになった。",
          "入口が閉まったので札を取り外した。",
          "小さい札で迷う人がいたため、札を大きくした。"
        ],
        "correct": 2,
        "reasons": [
          "原因と結果を入れ替えている。",
          "入口が閉まったことも札を外したこともない。",
          "3番の困りごとに対して4番の工夫をした。"
        ],
        "evidence": [
          [
            "s3",
            "s4"
          ]
        ],
        "hint": "「そのため」の前と後をつなごう。",
        "explanation": "3番の困りごとに対して4番の工夫をした。 原因と結果を入れ替えている。",
        "mode": "objective",
        "review": "内部作問・第三者確認待ち",
        "curriculum": "C 読むこと（対応案・部分練習）",
        "currentRef": "C(1)ア",
        "trap": {
          "type": "reverse",
          "target": 0
        }
      }
    ],
    "source": "独自制作・架空の場面／資料",
    "review": "内部作問・第三者レビュー待ち",
    "rights": "第三者素材なし・公開／販売権利確認待ち"
  },
  {
    "id": "S13-T25",
    "grade": 4,
    "level": 2,
    "title": "学級新聞の準備",
    "genre": "物語",
    "course": "choice-lab",
    "difficulty": "選択肢を見抜く練習",
    "segments": [
      {
        "id": "s1",
        "text": "莉子は校庭で見つけた草花について調べ、記事の下書きをした。"
      },
      {
        "id": "s2",
        "text": "大地は莉子の下書きを読み、読みやすい見出しを提案した。"
      },
      {
        "id": "s3",
        "text": "莉子は見出しを取り入れ、記事の内容をもう一度確かめた。"
      },
      {
        "id": "s4",
        "text": "大地は完成した記事に合わせ、紙面の配置を考えた。"
      }
    ],
    "questions": [
      {
        "id": "S13-T25-Q1",
        "skill": "行動",
        "prompt": "見出しを提案したのはだれか。",
        "options": [
          "莉子が大地の下書きを読んで提案した。",
          "先生が二人に提案した。",
          "大地が莉子の下書きを読んで提案した。"
        ],
        "correct": 2,
        "reasons": [
          "二人の役割が入れ替わっている。",
          "先生による提案は書かれていない。",
          "2番に大地が提案したとある。"
        ],
        "evidence": [
          [
            "s2"
          ]
        ],
        "hint": "それぞれの名前の後の動作を確かめよう。",
        "explanation": "2番に大地が提案したとある。 二人の役割が入れ替わっている。",
        "mode": "objective",
        "review": "内部作問・第三者確認待ち",
        "curriculum": "C 読むこと（対応案・部分練習）",
        "currentRef": "C(1)イ",
        "trap": {
          "type": "subject",
          "target": 0
        }
      },
      {
        "id": "S13-T25-Q2",
        "skill": "行動",
        "prompt": "記事完成に向けた二人の仕事を正しく説明したものはどれか。",
        "options": [
          "莉子は内容を確かめ、大地は紙面の配置を考えた。",
          "大地は内容を確かめ、莉子は紙面の配置を考えた。",
          "二人とも記事の内容を確かめなかった。"
        ],
        "correct": 0,
        "reasons": [
          "3番と4番に対応する。",
          "莉子と大地の行動が入れ替わっている。",
          "3番で莉子が内容を確かめている。"
        ],
        "evidence": [
          [
            "s3",
            "s4"
          ]
        ],
        "hint": "3番と4番を人ごとに整理しよう。",
        "explanation": "3番と4番に対応する。 莉子と大地の行動が入れ替わっている。",
        "mode": "objective",
        "review": "内部作問・第三者確認待ち",
        "curriculum": "C 読むこと（対応案・部分練習）",
        "currentRef": "C(1)イ",
        "trap": {
          "type": "subject",
          "target": 1
        }
      }
    ],
    "source": "独自制作・架空の場面／資料",
    "review": "内部作問・第三者レビュー待ち",
    "rights": "第三者素材なし・公開／販売権利確認待ち"
  },
  {
    "id": "S13-T26",
    "grade": 6,
    "level": 3,
    "title": "朝の読書の記録",
    "genre": "複数資料",
    "course": "choice-lab",
    "difficulty": "選択肢を見抜く練習",
    "segments": [
      {
        "id": "s1",
        "text": "【調査記録】ある学級で、月曜の朝に読書をした児童は24人中18人だった。"
      },
      {
        "id": "s2",
        "text": "火曜の朝に読書をした児童は24人中20人だった。"
      },
      {
        "id": "s3",
        "text": "【係のメモ】調べたのはこの学級の二日間だけで、ほかの学級やほかの曜日は調べていない。"
      },
      {
        "id": "s4",
        "text": "読書をした時間や本の冊数は記録していない。"
      }
    ],
    "questions": [
      {
        "id": "S13-T26-Q1",
        "skill": "資料比較",
        "prompt": "調査記録から言えることはどれか。",
        "options": [
          "月曜は20人、火曜は18人が読書をした。",
          "調べた二日間とも、この学級で読書をした児童は半数を超えていた。",
          "学校の全学級で毎日半数を超える児童が読書をしている。"
        ],
        "correct": 1,
        "reasons": [
          "曜日ごとの人数が逆。",
          "18人と20人はいずれも12人を超える。",
          "調査の対象を全学級・毎日に広げている。"
        ],
        "evidence": [
          [
            "s1",
            "s2",
            "s3"
          ]
        ],
        "hint": "対象はどの学級・何日間か。24人の半分は12人。",
        "explanation": "18人と20人はいずれも12人を超える。 調査の対象を全学級・毎日に広げている。",
        "mode": "objective",
        "review": "内部作問・第三者確認待ち",
        "curriculum": "C 読むこと（対応案・部分練習）",
        "currentRef": "C(1)ウ",
        "trap": {
          "type": "generalize",
          "target": 2
        }
      },
      {
        "id": "S13-T26-Q2",
        "skill": "資料比較",
        "prompt": "火曜について分かることはどれか。",
        "options": [
          "この学級では、火曜の読書人数が月曜より2人多かった。",
          "読書した時間が月曜より2分長かった。",
          "どの学級でも火曜は月曜より読書人数が2人多い。"
        ],
        "correct": 0,
        "reasons": [
          "20−18＝2人で、記録の範囲で正しい。",
          "4番で時間は未記録とある。",
          "一学級の結果をどの学級にも当てはめている。"
        ],
        "evidence": [
          [
            "s1",
            "s2",
            "s3"
          ]
        ],
        "hint": "人数・時間・調査範囲を区別しよう。",
        "explanation": "20−18＝2人で、記録の範囲で正しい。 一学級の結果をどの学級にも当てはめている。",
        "mode": "objective",
        "review": "内部作問・第三者確認待ち",
        "curriculum": "C 読むこと（対応案・部分練習）",
        "currentRef": "C(1)ウ",
        "trap": {
          "type": "generalize",
          "target": 2
        }
      }
    ],
    "source": "独自制作・架空の場面／資料",
    "review": "内部作問・第三者レビュー待ち",
    "rights": "第三者素材なし・公開／販売権利確認待ち"
  },
  {
    "id": "S13-T27",
    "grade": 5,
    "level": 3,
    "title": "体験会の案内",
    "genre": "説明文",
    "course": "choice-lab",
    "difficulty": "選択肢を見抜く練習",
    "segments": [
      {
        "id": "s1",
        "text": "工作体験会は土曜日に行われ、参加費は無料である。"
      },
      {
        "id": "s2",
        "text": "参加には前日までの申し込みが必要で、定員は十二人である。"
      },
      {
        "id": "s3",
        "text": "道具は会場で借りられるが、作品を持ち帰る袋は自分で用意する。"
      },
      {
        "id": "s4",
        "text": "開始時刻は午前十時である。"
      }
    ],
    "questions": [
      {
        "id": "S13-T27-Q1",
        "skill": "条件",
        "prompt": "参加条件を正しく説明した選択肢はどれか。",
        "options": [
          "参加費は無料なので申し込みも必要ない。",
          "参加費は千円で、申し込みが必要だ。",
          "参加費は無料だが前日までの申し込みが必要だ。"
        ],
        "correct": 2,
        "reasons": [
          "無料は正しいが、申し込み不要は2番に反する。",
          "参加費が千円という部分が1番に反する。",
          "1番と2番の両方に一致する。"
        ],
        "evidence": [
          [
            "s1",
            "s2"
          ]
        ],
        "hint": "参加費と申し込みを別々に確かめよう。",
        "explanation": "1番と2番の両方に一致する。 無料は正しいが、申し込み不要は2番に反する。",
        "mode": "objective",
        "review": "内部作問・第三者確認待ち",
        "curriculum": "C 読むこと（対応案・部分練習）",
        "currentRef": "C(1)ア",
        "trap": {
          "type": "partial",
          "target": 0
        }
      },
      {
        "id": "S13-T27-Q2",
        "skill": "条件",
        "prompt": "持ち物について案内に合うものはどれか。",
        "options": [
          "道具は会場で借りられ、袋も会場で借りられる。",
          "道具は会場で借りられるが、袋は自分で用意する。",
          "道具も袋も必要ない。"
        ],
        "correct": 1,
        "reasons": [
          "道具については正しいが、袋については3番に反する。",
          "3番の両条件に合う。",
          "袋を用意する必要がある。"
        ],
        "evidence": [
          [
            "s3"
          ]
        ],
        "hint": "「が」の前後を別々に確かめよう。",
        "explanation": "3番の両条件に合う。 道具については正しいが、袋については3番に反する。",
        "mode": "objective",
        "review": "内部作問・第三者確認待ち",
        "curriculum": "C 読むこと（対応案・部分練習）",
        "currentRef": "C(1)ア",
        "trap": {
          "type": "partial",
          "target": 0
        }
      }
    ],
    "source": "独自制作・架空の場面／資料",
    "review": "内部作問・第三者レビュー待ち",
    "rights": "第三者素材なし・公開／販売権利確認待ち"
  },
  {
    "id": "S13-T28",
    "grade": 5,
    "level": 3,
    "title": "伝わる案内を作るには",
    "genre": "説明文",
    "course": "choice-lab",
    "difficulty": "選択肢を見抜く練習",
    "segments": [
      {
        "id": "s1",
        "text": "案内を作るときに大切なのは、読む人が必要な情報を受け取れるようにすることだ。"
      },
      {
        "id": "s2",
        "text": "例えば、文字が小さくて読みにくい場合には、文字を大きくするとよい。"
      },
      {
        "id": "s3",
        "text": "文字だけでは場所が分かりにくい場合には、地図や矢印を添える方法もある。"
      },
      {
        "id": "s4",
        "text": "このように、読む人の困りごとに合わせて、表し方を選ぶことが大切なのである。"
      }
    ],
    "questions": [
      {
        "id": "S13-T28-Q1",
        "skill": "要旨",
        "prompt": "筆者が最も伝えたいことはどれか。",
        "options": [
          "読む人に合わせて情報の表し方を工夫することが大切だ。",
          "案内は文字を大きくすることだけが大切だ。",
          "案内には文字を使ってはいけない。"
        ],
        "correct": 0,
        "reasons": [
          "1番と4番の主張をまとめている。",
          "2番の一例を主張全体と取り違えている。",
          "文字を禁止していない。"
        ],
        "evidence": [
          [
            "s1",
            "s4"
          ]
        ],
        "hint": "最初と最後の文に注目し、例より広い考えを探そう。",
        "explanation": "1番と4番の主張をまとめている。 2番の一例を主張全体と取り違えている。",
        "mode": "objective",
        "review": "内部作問・第三者確認待ち",
        "curriculum": "C 読むこと（対応案・部分練習）",
        "currentRef": "C(1)ア",
        "trap": {
          "type": "example",
          "target": 1
        }
      },
      {
        "id": "S13-T28-Q2",
        "skill": "構成",
        "prompt": "第3文の地図や矢印は、文章全体でどんな役割をもつか。",
        "options": [
          "地図や矢印を使うことだけが文章全体の結論だ。",
          "案内の作り方の工夫を具体的に示す例だ。",
          "案内の問題点を数字で調べた結果だ。"
        ],
        "correct": 1,
        "reasons": [
          "具体例と文章全体の結論を混同している。",
          "1番・4番の主張を3番が具体化している。",
          "数値調査は行われていない。"
        ],
        "evidence": [
          [
            "s1",
            "s3",
            "s4"
          ]
        ],
        "hint": "第3文が何を説明する例か、前後を読もう。",
        "explanation": "1番・4番の主張を3番が具体化している。 具体例と文章全体の結論を混同している。",
        "mode": "objective",
        "review": "内部作問・第三者確認待ち",
        "curriculum": "C 読むこと（対応案・部分練習）",
        "currentRef": "C(1)ア",
        "trap": {
          "type": "example",
          "target": 0
        }
      }
    ],
    "source": "独自制作・架空の場面／資料",
    "review": "内部作問・第三者レビュー待ち",
    "rights": "第三者素材なし・公開／販売権利確認待ち"
  }
];
const byId=Object.fromEntries(TYPES.map(t=>[t.id,t]));
function validChoice(q,value){return !!q?.trap&&typeof value==='string'&&choices(q).some(t=>t.id===value);}
function classify(q,value){return validChoice(q,value)?value===q.trap.type:null;}
function items(passages,id){return passages.flatMap(p=>p.questions.filter(q=>q.trap&&(!id||q.trap.type===id)).map(q=>({p,q})));}
function status(state,q){const a=[...state.attempts].reverse().find(a=>a.qid===q.id);return {attempted:!!a,answer:a?.correct??null,evidence:a?.evidence??null,classified:classify(q,a?.trapChoice)};}
function summary(state,passages,id){const a=items(passages,id),s=a.map(x=>status(state,x.q));return {total:a.length,attempted:s.filter(x=>x.attempted).length,classified:s.filter(x=>x.classified!==null).length,correct:s.filter(x=>x.classified===true).length,next:(a.find((_,i)=>s[i].attempted&&(s[i].answer!==true||s[i].evidence!=='exact'||s[i].classified===false))||a.find((_,i)=>!s[i].attempted)||a.find((_,i)=>s[i].classified===null)||a[0])?.q.id||null};}
function choices(q){const t=byId[q?.trap?.type];if(!t)return [];const list=[t,...t.alternatives.map(id=>byId[id])];const offset=(TYPES.indexOf(t)+(q.id.endsWith('Q2')?1:0))%list.length;return list.slice(offset).concat(list.slice(0,offset));}
const api={TYPES,byId,passages,validChoice,classify,items,status,summary,choices};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.ChoiceLab=api;if(Array.isArray(g.PASSAGES))g.PASSAGES.push(...passages);
})(globalThis);
