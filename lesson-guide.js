/* Editorial lesson plans. No student records or storage operations. */
(function(g){'use strict';
const plans=[
  {
    "id": "H01",
    "grade": 1,
    "mode": "home",
    "passageId": "S13-T01",
    "qids": [
      "S13-T01-Q1",
      "S13-T01-Q2"
    ],
    "title": "できごとの順番と手がかり",
    "goal": "したことの順番をたどり、答えの文を指さす。",
    "prompt": "どの文を見てそう思ったの？",
    "support": "一つずつ声に出して読む。"
  },
  {
    "id": "H02",
    "grade": 2,
    "mode": "home",
    "passageId": "S13-T03",
    "qids": [
      "S13-T03-Q1",
      "S13-T03-Q2"
    ],
    "title": "つなぎ言葉と理由",
    "goal": "行動の前後と、行動した理由を本文から見つける。",
    "prompt": "その前に何が書いてあった？",
    "support": "つなぎ言葉の前後を続けて読もう。"
  },
  {
    "id": "H03",
    "grade": 3,
    "mode": "home",
    "passageId": "S13-T47",
    "qids": [
      "S13-T47-Q2",
      "S13-T47-Q3"
    ],
    "title": "発見と気持ち",
    "goal": "友達の言葉と人物の行動の変化を結び付ける。",
    "prompt": "どんな行動から、その気持ちが分かる？",
    "support": "会話と行動に別々に線を引く。"
  },
  {
    "id": "H04",
    "grade": 4,
    "mode": "home",
    "passageId": "S13-T51",
    "qids": [
      "S13-T51-Q2",
      "S13-T51-Q3"
    ],
    "title": "人物の変化と場面の役割",
    "goal": "人物の気づきと、そのきっかけを考える。",
    "prompt": "その場面がなかったら、話はどう変わる？",
    "support": "前後のまとまりを見比べる。"
  },
  {
    "id": "H05",
    "grade": 5,
    "mode": "home",
    "passageId": "S13-T35",
    "qids": [
      "S13-T35-Q1",
      "S13-T35-Q3"
    ],
    "title": "情報を確かめる",
    "goal": "元のお知らせとAI回答の模擬文を比べ、確かめられる範囲を考える。",
    "prompt": "元の資料のどこまでが根拠になる？",
    "support": "模擬AI回答だけで決めず、元資料へ戻る。"
  },
  {
    "id": "H06",
    "grade": 6,
    "mode": "home",
    "passageId": "S13-T59",
    "qids": [
      "S13-T59-Q1",
      "S13-T59-Q2"
    ],
    "title": "時刻表と条件",
    "goal": "到着予定時刻・歩く時間・費用を照らし合わせる。",
    "prompt": "どの条件をまだ確かめていない？",
    "support": "表の数字に単位を書き添える。"
  },
  {
    "id": "C01",
    "grade": 1,
    "mode": "class",
    "passageId": "S13-T02",
    "qids": [
      "S13-T02-Q1",
      "S13-T02-Q2",
      "S13-T02-Q3"
    ],
    "title": "じゅんばんを つなげよう",
    "goal": "作り方の順序を読み、材料と文全体の内容を説明する。",
    "prompt": "はじめとつぎの文を入れ替えてもよいかな？",
    "support": "本文のまとまりごとに番号を付ける。"
  },
  {
    "id": "C02",
    "grade": 2,
    "mode": "class",
    "passageId": "S13-T04",
    "qids": [
      "S13-T04-Q1",
      "S13-T04-Q2",
      "S13-T04-Q3"
    ],
    "title": "おしらせの きまりを よもう",
    "goal": "指示語と条件を区別し、きまりが書かれた文を示す。",
    "prompt": "どんなときのきまりか、文で確かめよう。",
    "support": "条件ごとに本文を読み直す。"
  },
  {
    "id": "C03",
    "grade": 3,
    "mode": "class",
    "passageId": "S13-T50",
    "qids": [
      "S13-T50-Q1",
      "S13-T50-Q2",
      "S13-T50-Q3"
    ],
    "title": "説明文の工夫を読み取ろう",
    "goal": "つなぎ言葉と筆者のまとめを結び付ける。",
    "prompt": "二つの工夫は、どんな言葉でつながっている？",
    "support": "段落や文のつながりを板書で整理する。"
  },
  {
    "id": "C04",
    "grade": 4,
    "mode": "class",
    "passageId": "S13-T13",
    "qids": [
      "S13-T13-Q1",
      "S13-T13-Q2",
      "S13-T13-Q3"
    ],
    "title": "理科の記録から考えよう",
    "goal": "観察した事実と、まだ確かめていない原因を区別する。",
    "prompt": "この記録だけで言えるのはどこまで？",
    "support": "数値の比較と原因の推測を別に書く。"
  },
  {
    "id": "C05",
    "grade": 5,
    "mode": "class",
    "passageId": "S13-T75",
    "qids": [
      "S13-T75-Q1",
      "S13-T75-Q2",
      "S13-T75-Q3",
      "S13-T75-Q5"
    ],
    "title": "推理長文：根拠から判断する",
    "goal": "人物の推測と記録・発見をつなぎ、調査の経過を記述する。",
    "prompt": "最初の考えは何に基づき、後で何を確かめた？",
    "support": "本文を先に読み、記録が出てくるまとまりを確認する。"
  },
  {
    "id": "C06",
    "grade": 6,
    "mode": "class",
    "passageId": "S13-T77",
    "qids": [
      "S13-T77-Q1",
      "S13-T77-Q2",
      "S13-T77-Q5",
      "S13-T77-Q6"
    ],
    "title": "総合推理：記事を確かめる",
    "goal": "数え方・表・記事・証言を照合し、訂正報告書を書く。",
    "prompt": "数値が正しくても、原因まで言えるかな？",
    "support": "資料ごとの役割を確認してから計算・記述する。"
  }
];
const routines={
  "home": [
    {
      "minutes": 2,
      "label": "読む",
      "detail": "問いと本文・資料を一緒に読む。長ければ区切って読む。"
    },
    {
      "minutes": 5,
      "label": "根拠と答え",
      "detail": "選んだ根拠を指さし、答えや理由を考える。途中まででもよい。"
    },
    {
      "minutes": 3,
      "label": "振り返り",
      "detail": "答えだけでなく根拠を確かめ、家の人に理由を話す。"
    }
  ],
  "class": [
    {
      "minutes": 5,
      "label": "導入",
      "detail": "めあてを示し、問いを読む。教材番号を共有する。"
    },
    {
      "minutes": 10,
      "label": "個人で読む",
      "detail": "本文・資料を読み、根拠に線を引く。"
    },
    {
      "minutes": 15,
      "label": "考えをつなぐ",
      "detail": "指定の問題に取り組み、理由を言葉にする。記述は時間に合わせて調整する。"
    },
    {
      "minutes": 10,
      "label": "交流",
      "detail": "同じ答えでも異なる根拠や説明を比較する。個人の正誤を全体に表示しない。"
    },
    {
      "minutes": 5,
      "label": "振り返り",
      "detail": "答えと根拠を分けて確認し、次に使う読み方を言葉にする。"
    }
  ]
};
function resolve(P,id){const d=plans.find(x=>x.id===id),p=d&&Array.isArray(P)&&P.find(x=>x.id===d.passageId&&x.grade===d.grade);if(!p||!Array.isArray(p.questions)||!Array.isArray(p.segments))return null;const items=d.qids.map(id=>p.questions.find(q=>q.id===id));if(items.some(q=>!q)||new Set(d.qids).size!==d.qids.length)return null;const steps=routines[d.mode].map(x=>({...x}));return {...d,p,items,steps,minutes:steps.reduce((n,x)=>n+x.minutes,0)};}
function catalog(P,mode='all',grade='all'){if(!['all','home','class'].includes(mode)||grade!=='all'&&(!Number.isInteger(grade)||grade<1||grade>6))return [];return plans.map(p=>resolve(P,p.id)).filter(x=>x&&(mode==='all'||mode===x.mode)&&(grade==='all'||grade===x.grade));}
function projection(P,id,index){const d=resolve(P,id);if(!d||!Number.isInteger(index)||index<0||index>=d.items.length)return null;const p=d.p,q=d.items[index],segment=id=>p.segments.find(s=>s.id===id),groups=p.sources?p.sources.map(s=>s.kind==='text'?{title:s.title,kind:'text',lines:s.segmentIds.map(segment).filter(Boolean).map(x=>({id:x.id,text:x.text}))}:{title:s.title,kind:'table',columns:s.columns.slice(),rows:s.rows.map((r,i)=>({id:s.segmentIds[i],values:r.map(v=>String(v)+(s.unit||''))}))}):p.paragraphs?p.paragraphs.map((s,i)=>({title:'第'+(i+1)+'段落',kind:'text',lines:s.segmentIds.map(segment).filter(Boolean).map(x=>({id:x.id,text:x.text}))})):[{title:'本文',kind:'text',lines:p.segments.map(s=>({id:s.id,text:s.text}))}];return {id:d.id,title:p.title,grade:p.grade,goal:d.goal,questionId:q.id,prompt:q.prompt,mode:q.mode,options:q.mode==='writing'?[]:q.options.slice(),range:q.mode==='writing'?{min:q.rubric.min,max:q.rubric.max}:null,index,total:d.items.length,groups};}
const api={plans,resolve,catalog,projection};if(typeof module==='object'&&module.exports)module.exports=api;g.DokkaiLessonGuide=api;
})(globalThis);
