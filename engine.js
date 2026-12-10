(function(g){'use strict';
const VERSION=1,KEY='manabitane.s13.dokkai.preview.v1';
const SKILLS=['順序','根拠','行動','指示語','接続語','理由','条件','中心文','心情','構成','事実と意見','要旨','表現','資料比較','複数解釈','語彙'];
const isObj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const fresh=()=>({version:VERSION,grade:null,unit:null,settings:{large:false,contrast:false,ruby:true,slowSpeech:false},attempts:[],resume:null});
const uniq=x=>[...new Set(x)];
function evidence(q,selected,answer){const sets=q.mode==='open'?(q.evidence[String(answer)]||[]):q.evidence; if(!sets.length)return 'self';const ss=uniq(selected);if(sets.some(s=>s.length===ss.length&&s.every(i=>ss.includes(i))))return 'exact';if(sets.some(s=>s.every(i=>ss.includes(i))))return 'extra';if(sets.some(s=>s.some(i=>ss.includes(i))))return 'partial';return 'missing';}
function result(q,selected,answer){return {answer:q.mode==='open'||q.mode==='writing'?null:answer===q.correct,evidence:evidence(q,selected,answer)};}
function indexOf(passages,qid){for(const p of passages){const i=p.questions.findIndex(q=>q.id===qid);if(i!==-1)return {p,q:p.questions[i],i};}return null;}
function sanitize(raw,passages){if(!isObj(raw)||raw.version!==VERSION)throw Error('対応していない保存形式です。'); const out=fresh();if(Number.isInteger(raw.grade)&&raw.grade>=1&&raw.grade<=6)out.grade=raw.grade;if(SKILLS.includes(raw.unit))out.unit=raw.unit;out.settings={large:raw.settings?.large===true,contrast:raw.settings?.contrast===true,ruby:raw.settings?.ruby!==false,slowSpeech:raw.settings?.slowSpeech===true};if(!Array.isArray(raw.attempts))throw Error('記録の形式が違います。');if(raw.attempts.length>5000)throw Error('記録が多すぎます。');
for(const a of raw.attempts){if(!isObj(a))continue;const item=indexOf(passages,a.qid);if(!item||!Number.isInteger(a.answer)||a.answer<0||a.answer>=item.q.options.length||!Array.isArray(a.selected)||!['self','hint'].includes(a.reason)||typeof a.time!=='string'||!Number.isFinite(Date.parse(a.time)))continue;const selected=uniq(a.selected.filter(s=>item.p.segments.some(x=>x.id===s)));if(!selected.length)continue;const r=result(item.q,selected,a.answer);const record={qid:a.qid,answer:a.answer,selected,reason:a.reason,hint:a.hint===true,time:new Date(a.time).toISOString(),correct:r.answer,evidence:r.evidence};if(item.q.mode==='writing')record.writing=true;if(item.q.trap&&g.ChoiceLab?.validChoice(item.q,a.trapChoice)){record.trapChoice=a.trapChoice;record.trapCorrect=g.ChoiceLab.classify(item.q,a.trapChoice);}out.attempts.push(record);}
if(isObj(raw.resume)){const item=indexOf(passages,raw.resume.qid);if(item){const selected=uniq((Array.isArray(raw.resume.selected)?raw.resume.selected:[]).filter(s=>item.p.segments.some(x=>x.id===s)));let answer=Number.isInteger(raw.resume.answer)&&raw.resume.answer>=0&&raw.resume.answer<item.q.options.length?raw.resume.answer:null;let stage=['evidence','choice','reason'].includes(raw.resume.stage)?raw.resume.stage:'evidence';if(item.q.mode==='writing'){if(selected.length&&stage!=='evidence'){stage='reason';answer=0;}else{stage='evidence';answer=null;}}out.resume={qid:item.q.id,selected,answer,stage:!selected.length?'evidence':answer===null&&stage==='reason'?'choice':stage,hint:raw.resume.hint===true};}}
return out;}
function latestFor(state,qid){return [...state.attempts].reverse().find(a=>a.qid===qid);}
function reviewIds(state){const latest=new Map();for(const a of state.attempts)latest.set(a.qid,a);return [...latest.values()].filter(a=>a.correct===false||a.correct===true&&a.evidence!=='exact'||a.hint||a.trapCorrect===false||a.writing===true&&a.evidence!=='exact').map(a=>a.qid);}
function stats(state){const latest=new Map();for(const a of state.attempts)latest.set(a.qid,a);const objective=[...latest.values()].filter(a=>a.correct!==null);return {unique:latest.size,objective:objective.length,answers:objective.filter(a=>a.correct).length,evidence:objective.filter(a=>a.evidence==='exact').length,both:objective.filter(a=>a.correct&&a.evidence==='exact'&&!a.hint).length,open:[...latest.values()].filter(a=>a.correct===null).length,review:reviewIds(state).length};}

/* Release hardening: never replace a corrupt/unsupported stored backup implicitly. */
function inspectBackup(raw,passages){const candidate=sanitize(raw,passages);if(candidate.attempts.length!==raw.attempts.length)throw Error('一部の学習記録を読み取れません。元のデータを保護するため復元を中止しました。');if(raw.resume!=null&&!candidate.resume)throw Error('途中の学習記録を読み取れません。元のデータを保護するため復元を中止しました。');return candidate;}
function readStorage(storage,passages){let raw;try{raw=storage.getItem(KEY);}catch{return {state:fresh(),locked:true,raw:null,error:true};}if(raw==null)return {state:fresh(),locked:false,raw:null,error:false};try{return {state:inspectBackup(JSON.parse(raw),passages),locked:false,raw:null,error:false};}catch{return {state:fresh(),locked:true,raw,error:true};}}
function writeStorage(storage,state,lock,explicit=false){if(lock.locked&&!explicit)return false;try{storage.setItem(KEY,JSON.stringify(state));lock.locked=false;lock.raw=null;lock.error=false;return true;}catch{lock.error=true;return false;}}
function normalizeStudyCode(value){return String(value??'').normalize('NFKC').trim().toUpperCase().replace(/[‐‑‒–—−ー]/g,'-').replace(/\s+/g,'');}
function resolveStudyCode(passages,value){const id=normalizeStudyCode(value);if(!/^S13-T\d{2}(?:-Q\d+)?$/.test(id))return null;const p=passages.find(p=>p.id===id);if(p)return {type:'passage',id:p.id};const item=indexOf(passages,id);return item?{type:'question',id:item.q.id}:null;}
function recommend(items,state){const review=new Set(reviewIds(state));return items.find(x=>review.has(x.q.id))||items.find(x=>!latestFor(state,x.q.id))||items[0]||null;}


/* Formative reading profile. Latest recorded attempt per question, no ability rating. */
function learningStatus(q,a){
 if(q.mode!=='objective')return a?'ungraded':'ungraded-new';
 if(!a)return 'new';
 const answer=a.correct===true,exact=a.evidence==='exact';
 if(!answer&&!exact)return 'both';
 if(!exact)return 'evidence';
 if(!answer)return 'answer';
 if(a.trapCorrect===false)return 'trap';
 if(a.hint===true||a.reason==='hint')return 'hint';
 return 'solid';
}
const LEARNING_REVIEW=['both','evidence','answer','trap','hint'];
function learningProfile(passages,state,grade=null){
 const latest=new Map();for(const a of state.attempts||[])latest.set(a.qid,a);
 const entries=passages.filter(p=>grade===null||p.grade===grade).flatMap(p=>p.questions.map(q=>{const attempt=latest.get(q.id)||null;return {p,q,attempt,status:learningStatus(q,attempt)};}));
 function summarize(es){
  const obj=es.filter(x=>x.q.mode==='objective'),done=obj.filter(x=>x.attempt),ungraded=es.filter(x=>x.q.mode!=='objective');
  return {total:es.length,attempted:es.filter(x=>x.attempt).length,objectiveTotal:obj.length,objectiveAttempted:done.length,answers:done.filter(x=>x.attempt.correct===true).length,evidence:done.filter(x=>x.attempt.evidence==='exact').length,independent:done.filter(x=>x.attempt.correct===true&&x.attempt.evidence==='exact'&&x.attempt.hint!==true&&x.attempt.reason!=='hint').length,hints:done.filter(x=>x.attempt.hint===true||x.attempt.reason==='hint').length,review:done.filter(x=>LEARNING_REVIEW.includes(x.status)).length,ungradedTotal:ungraded.length,ungradedAttempted:ungraded.filter(x=>x.attempt).length};
 }
 return {grade,entries,overall:summarize(entries),skills:SKILLS.map(skill=>({skill,...summarize(entries.filter(x=>x.q.skill===skill))})).filter(s=>s.total>0)};
}
function learningPlan(profile,limit=5){
 limit=Math.max(0,Math.min(5,Number.isInteger(limit)?limit:5));
 const all=profile.entries.filter(x=>x.q.mode==='objective'),review=all.filter(x=>LEARNING_REVIEW.includes(x.status)).sort((a,b)=>LEARNING_REVIEW.indexOf(a.status)-LEARNING_REVIEW.indexOf(b.status)),fresh=all.filter(x=>x.status==='new');
 const selected=[],skills=new Set(),passages=new Set();
 function pick(pool,n){while(n>0&&selected.length<limit&&pool.length){
  const i=pool.findIndex(x=>!skills.has(x.q.skill)&&!passages.has(x.p.id)),j=pool.findIndex(x=>!skills.has(x.q.skill)),k=pool.findIndex(x=>!passages.has(x.p.id));
  const x=pool.splice(i>=0?i:j>=0?j:k>=0?k:0,1)[0];selected.push(x);skills.add(x.q.skill);passages.add(x.p.id);n--;
 }}
 // Reserve up to two new problems when both review and new work exist.
 pick(review,fresh.length?Math.max(0,limit-Math.min(2,fresh.length)):limit);
 pick(fresh,limit-selected.length);
 pick(review,limit-selected.length);
 return selected;
}


/* Editorial course order. Tracks reuse existing questions and storage. */
const COURSE_TRACKS=[
  {
    "id": "g1-1",
    "kind": "grade",
    "grade": 1,
    "stage": 1,
    "label": "基礎",
    "name": "だれが、なにをした？",
    "description": "短い物語を読み、行動や順番を確かめる。",
    "passageIds": [
      "S13-T01",
      "S13-T39"
    ]
  },
  {
    "id": "g1-2",
    "kind": "grade",
    "grade": 1,
    "stage": 2,
    "label": "標準",
    "name": "文をつなげて読む",
    "description": "手紙・手順の内容を、前後の文から考える。",
    "passageIds": [
      "S13-T41",
      "S13-T40"
    ]
  },
  {
    "id": "g1-3",
    "kind": "grade",
    "grade": 1,
    "stage": 3,
    "label": "発展",
    "name": "だいじなことを見つける",
    "description": "文章全体の内容や、生活のお知らせを読み取る。",
    "passageIds": [
      "S13-T02",
      "S13-T42"
    ]
  },
  {
    "id": "g2-1",
    "kind": "grade",
    "grade": 2,
    "stage": 1,
    "label": "基礎",
    "name": "ことばのつながり",
    "description": "指示語や接続語が示すことを確かめる。",
    "passageIds": [
      "S13-T19",
      "S13-T20",
      "S13-T03"
    ]
  },
  {
    "id": "g2-2",
    "kind": "grade",
    "grade": 2,
    "stage": 2,
    "label": "標準",
    "name": "行動とそのわけ",
    "description": "理由・条件・観察したことを読み取る。",
    "passageIds": [
      "S13-T43",
      "S13-T45",
      "S13-T44"
    ]
  },
  {
    "id": "g2-3",
    "kind": "grade",
    "grade": 2,
    "stage": 3,
    "label": "発展",
    "name": "お知らせ・案内を使う",
    "description": "必要な情報と条件を組み合わせる。",
    "passageIds": [
      "S13-T04",
      "S13-T46"
    ]
  },
  {
    "id": "g3-1",
    "kind": "grade",
    "grade": 3,
    "stage": 1,
    "label": "基礎",
    "name": "ことばを手がかりに",
    "description": "指示語・接続語・前後の文から言葉の意味を考える。",
    "passageIds": [
      "S13-T21",
      "S13-T22",
      "S13-T47"
    ]
  },
  {
    "id": "g3-2",
    "kind": "grade",
    "grade": 3,
    "stage": 2,
    "label": "標準",
    "name": "理由と中心の考え",
    "description": "説明の流れをとらえ、中心となる内容を読む。",
    "passageIds": [
      "S13-T06",
      "S13-T48",
      "S13-T50"
    ]
  },
  {
    "id": "g3-3",
    "kind": "grade",
    "grade": 3,
    "stage": 3,
    "label": "発展",
    "name": "気持ちと表現を読む",
    "description": "行動や会話の変化から考え、別の読み方も確かめる。",
    "passageIds": [
      "S13-T05",
      "S13-T49"
    ]
  },
  {
    "id": "g4-1",
    "kind": "grade",
    "grade": 4,
    "stage": 1,
    "label": "基礎",
    "name": "人物・理由・語彙",
    "description": "人物の行動、説明の理由、文脈に合う言葉を読む。",
    "passageIds": [
      "S13-T07",
      "S13-T08",
      "S13-T51",
      "S13-T52"
    ]
  },
  {
    "id": "g4-2",
    "kind": "grade",
    "grade": 4,
    "stage": 2,
    "label": "標準",
    "name": "選択肢と文章の構成",
    "description": "主語や理由の取り違えを見抜き、段落の関係を考える。",
    "passageIds": [
      "S13-T23",
      "S13-T24",
      "S13-T25",
      "S13-T54"
    ]
  },
  {
    "id": "g4-3",
    "kind": "grade",
    "grade": 4,
    "stage": 3,
    "label": "発展",
    "name": "資料・長文に挑戦",
    "description": "記録と主張、長文の中心文や段落構成を確かめる。",
    "passageIds": [
      "S13-T13",
      "S13-T29",
      "S13-T53"
    ]
  },
  {
    "id": "g5-1",
    "kind": "grade",
    "grade": 5,
    "stage": 1,
    "label": "基礎",
    "name": "要旨・心情・条件",
    "description": "筆者の考えや表現、条件に合う選択肢を読む。",
    "passageIds": [
      "S13-T09",
      "S13-T10",
      "S13-T27",
      "S13-T28"
    ]
  },
  {
    "id": "g5-2",
    "kind": "grade",
    "grade": 5,
    "stage": 2,
    "label": "標準",
    "name": "文章と情報を深く読む",
    "description": "長文の心情・構成、事実と意見、推測を区別する。",
    "passageIds": [
      "S13-T15",
      "S13-T30",
      "S13-T36"
    ]
  },
  {
    "id": "g5-3",
    "kind": "grade",
    "grade": 5,
    "stage": 3,
    "label": "発展",
    "name": "本格長文・情報の吟味",
    "description": "約1500字の文章と複数資料から根拠を示して記述する。",
    "passageIds": [
      "S13-T35",
      "S13-T55",
      "S13-T56"
    ]
  },
  {
    "id": "g6-1",
    "kind": "grade",
    "grade": 6,
    "stage": 1,
    "label": "基礎",
    "name": "資料と主張の基本",
    "description": "数値・条件・主張の範囲を照合する。",
    "passageIds": [
      "S13-T11",
      "S13-T12",
      "S13-T14",
      "S13-T26"
    ]
  },
  {
    "id": "g6-2",
    "kind": "grade",
    "grade": 6,
    "stage": 2,
    "label": "標準",
    "name": "複数資料と要旨",
    "description": "複数資料、長文、AIのまとめやグラフを比較して説明する。",
    "passageIds": [
      "S13-T16",
      "S13-T17",
      "S13-T18",
      "S13-T31",
      "S13-T32",
      "S13-T33",
      "S13-T34",
      "S13-T37",
      "S13-T38"
    ]
  },
  {
    "id": "g6-3",
    "kind": "grade",
    "grade": 6,
    "stage": 3,
    "label": "発展",
    "name": "受験発展・教科横断",
    "description": "本格長文と理科・算数・社会の条件をつないで記述する。",
    "passageIds": [
      "S13-T57",
      "S13-T58",
      "S13-T59",
      "S13-T60",
      "S13-T61"
    ]
  },
  {
    "id": "exam-long",
    "kind": "exam",
    "grade": null,
    "label": "長文総合",
    "name": "物語文と説明文の長文演習",
    "description": "約1500字の物語文と説明文を読み、心情・構成・要旨・記述を練習する。",
    "passageIds": [
      "S13-T55",
      "S13-T56"
    ]
  },
  {
    "id": "exam-info",
    "kind": "exam",
    "grade": null,
    "label": "資料・情報総合",
    "name": "数値と主張を吟味する",
    "description": "数値の比較、調査の条件、グラフの尺度、判断の限界を考える。",
    "passageIds": [
      "S13-T57",
      "S13-T37",
      "S13-T38"
    ]
  },
  {
    "id": "exam-cross",
    "kind": "exam",
    "grade": null,
    "label": "適性検査総合",
    "name": "理数・社会の教科横断演習",
    "description": "実験条件、時刻表、予算、電力量の4題材を根拠に説明する。",
    "passageIds": [
      "S13-T58",
      "S13-T59",
      "S13-T60",
      "S13-T61"
    ]
  }
];
const TECHNIQUE_STAGES=[
  {
    "title": "1. 文から情報を取り出す",
    "description": "まず、どの言葉や出来事が手がかりになるかを確かめよう。",
    "skills": [
      [
        "順序",
        "はじめ・つぎ・さいごを探す。"
      ],
      [
        "根拠",
        "答えを支える文や資料の行を選ぶ。"
      ],
      [
        "行動",
        "だれが何をしたか、主語と動きをつなぐ。"
      ],
      [
        "指示語",
        "これ・それが指す内容を前後から探す。"
      ],
      [
        "接続語",
        "しかし・そこでなど、文をつなぐ言葉を見る。"
      ],
      [
        "語彙",
        "知らない言葉を前後の文から考える。"
      ]
    ]
  },
  {
    "title": "2. 文や段落をつなげる",
    "description": "一つの文だけでなく、前後の意味や文章全体を考えよう。",
    "skills": [
      [
        "理由",
        "なぜそうしたか、理由と結果をつなぐ。"
      ],
      [
        "条件",
        "いつ・どこ・どんな場合か、条件を確認する。"
      ],
      [
        "中心文",
        "具体例と段落の中心の考えを区別する。"
      ],
      [
        "心情",
        "行動・会話・描写から気持ちを考える。"
      ],
      [
        "構成",
        "段落の役割や前後の関係を考える。"
      ]
    ]
  },
  {
    "title": "3. 考えを比べ、説明する",
    "description": "文章全体や複数の情報を比べ、自分の言葉で説明しよう。",
    "skills": [
      [
        "事実と意見",
        "記録から分かることと、考え・推測を分ける。"
      ],
      [
        "要旨",
        "具体例を結び、筆者の中心の主張をまとめる。"
      ],
      [
        "表現",
        "言葉の選び方や描写の働きを考える。"
      ],
      [
        "資料比較",
        "数値・単位・条件・情報源を確かめる。"
      ],
      [
        "複数解釈",
        "本文を根拠に別の考え方も確かめる。"
      ]
    ]
  }
];
function courseTracks(passages,grade=null,kind='grade'){
 return COURSE_TRACKS.filter(t=>t.kind===kind&&(kind==='exam'||grade===null||t.grade===grade)).map(t=>{const added=passages.filter(p=>p.examExtension&&(t.kind==='grade'?t.stage===3&&p.grade===t.grade:t.id==='exam-long'?p.course==='long-read':t.id==='exam-cross'?p.course==='aptitude':t.id==='exam-info'?p.course==='information':false)).map(p=>p.id),passageIds=[...t.passageIds,...added.filter(id=>!t.passageIds.includes(id))];return {...t,passageIds,items:passageIds.flatMap(id=>{const p=passages.find(p=>p.id===id);return p?p.questions.map(q=>({p,q})):[]})};});
}
function findCourse(passages,id){return [...courseTracks(passages),...courseTracks(passages,null,'exam')].find(t=>t.id===id)||null;}
function courseProgress(track,state){
 const latest=new Map();for(const a of state.attempts||[])latest.set(a.qid,a);
 const entries=track.items.map(x=>{const attempt=latest.get(x.q.id)||null;return {...x,attempt,status:learningStatus(x.q,attempt)};});
 const done=entries.filter(x=>x.attempt),objective=done.filter(x=>x.q.mode==='objective');
 return {total:entries.length,attempted:done.length,objectiveAttempted:objective.length,answers:objective.filter(x=>x.attempt.correct===true).length,evidence:objective.filter(x=>x.attempt.evidence==='exact').length,review:objective.filter(x=>LEARNING_REVIEW.includes(x.status)).length,ungradedAttempted:done.length-objective.length,entries,next:entries.find(x=>!x.attempt)||null};
}
function courseNext(track,state,currentId){
 const a=courseProgress(track,state).entries,i=a.findIndex(x=>x.q.id===currentId);
 if(i<0)return null;
 return a.slice(i+1).find(x=>!x.attempt)||a.slice(0,i).find(x=>!x.attempt)||null;
}
function techniqueMap(passages,state,grade=null){
 const m=learningProfile(passages,state,grade);
 return TECHNIQUE_STAGES.map(t=>({title:t.title,description:t.description,skills:t.skills.map(([skill,tip])=>{const row=m.skills.find(s=>s.skill===skill);return row?{...row,tip}:null}).filter(Boolean)})).filter(t=>t.skills.length);
}
function familySummary(passages,state,grade=null){
 const profile=learningProfile(passages,state,grade),known=new Map(profile.entries.map(x=>[x.q.id,x])),recent=[],seen=new Set();
 for(let i=(state.attempts||[]).length-1;i>=0;i--){const a=state.attempts[i],x=known.get(a.qid);if(!x||seen.has(a.qid))continue;seen.add(a.qid);recent.push({...x,attempt:a});if(recent.length===5)break;}
 const reviewCounts={both:0,evidence:0,answer:0,trap:0,hint:0};
 for(const x of profile.entries)if(Object.hasOwn(reviewCounts,x.status))reviewCounts[x.status]++;
 return {profile,reviewCounts,recent,tracks:courseTracks(passages,grade).map(t=>({track:t,progress:courseProgress(t,state)}))};
}


/* Original micro-lessons: worked examples and separate practice; no persistent records. */
const MINI_LESSONS=[
  {
    "skill": "順序",
    "title": "したことの じゅんばん",
    "goal": "はじめ・つぎ・さいごを つなげよう。",
    "example": {
      "lines": [
        "まず、かみに えを かきます。",
        "つぎに、いろを ぬります。",
        "さいごに、なまえを かきます。"
      ]
    },
    "steps": [
      {
        "label": "じゅんばんの ことばを さがす",
        "ids": [
          0,
          1,
          2
        ],
        "explanation": "「まず」「つぎに」「さいごに」を みつける。"
      },
      {
        "label": "したことを ならべる",
        "ids": [
          0,
          1
        ],
        "explanation": "えを かいてから、いろを ぬる。"
      },
      {
        "label": "もんだいに あわせて たしかめる",
        "ids": [
          2
        ],
        "explanation": "さいごに したことは、なまえを かく こと。"
      }
    ],
    "practice": {
      "lines": [
        "まず、てを あらいます。",
        "つぎに、はんかちで てを ふきます。",
        "さいごに、いすに すわります。"
      ],
      "prompt": "てを あらった すぐ あとに、なにを する？",
      "options": [
        "いすに すわる。",
        "てを ふく。",
        "てを あらう。"
      ],
      "correct": 1,
      "evidence": [
        [
          0,
          1
        ],
        [
          1
        ]
      ],
      "explanations": [
        "いすに すわるのは さいご。",
        "「つぎに」の あとの ことが こたえ。",
        "てを あらうのは はじめ。"
      ],
      "hint": "「つぎに」の 文を みつけよう。"
    },
    "review": "独自制作・第三者教材レビュー前"
  },
  {
    "skill": "根拠",
    "title": "こたえの てがかり",
    "goal": "こたえを しめす 文を みつけよう。",
    "example": {
      "lines": [
        "みおは としょしつに いきました。",
        "みおは どうぶつの ほんを かりました。",
        "かりた ほんを かばんに いれました。"
      ]
    },
    "steps": [
      {
        "label": "なにを きかれている？",
        "ids": [],
        "explanation": "たとえば「なにを かりた？」と きかれたら、かりた ものを さがす。"
      },
      {
        "label": "こたえが ある 文を みつける",
        "ids": [
          1
        ],
        "explanation": "「どうぶつの ほんを かりました」が てがかり。"
      },
      {
        "label": "こたえと 文を くらべる",
        "ids": [
          1,
          2
        ],
        "explanation": "かばんに いれたことだけでは、どんな ほんかは わからない。"
      }
    ],
    "practice": {
      "lines": [
        "ゆうは こうえんへ いきました。",
        "すべりだいで あそびました。",
        "そのあと、おちゃを のみました。"
      ],
      "prompt": "ゆうは なにで あそんだ？",
      "options": [
        "ぶらんこ。",
        "なわとび。",
        "すべりだい。"
      ],
      "correct": 2,
      "evidence": [
        [
          1
        ]
      ],
      "explanations": [
        "ぶらんこは かいていない。",
        "なわとびは かいていない。",
        "2ばんの 文に こたえが あるよ。"
      ],
      "hint": "「あそびました」の 文を さがそう。"
    },
    "review": "独自制作・第三者教材レビュー前"
  },
  {
    "skill": "行動",
    "title": "だれが したの？",
    "goal": "ひとと したことを つなげよう。",
    "example": {
      "lines": [
        "はなは、えを かきました。",
        "りくは、その えに いろを ぬりました。",
        "ふたりで えを かざりました。"
      ]
    },
    "steps": [
      {
        "label": "ひとの なまえを みる",
        "ids": [
          0,
          1
        ],
        "explanation": "はなと りくが でてくる。"
      },
      {
        "label": "だれが なにを したか",
        "ids": [
          0,
          1
        ],
        "explanation": "はなは えを かき、りくは いろを ぬった。"
      },
      {
        "label": "ふたりで したことも みる",
        "ids": [
          2
        ],
        "explanation": "かざったのは ふたり。だれが したかを まちがえないように。"
      }
    ],
    "practice": {
      "lines": [
        "あきは はなに みずを やりました。",
        "けんは じょうろを かたづけました。",
        "ふたりで はなを みました。"
      ],
      "prompt": "じょうろを かたづけたのは だれ？",
      "options": [
        "けん。",
        "あき。",
        "ふたり。"
      ],
      "correct": 0,
      "evidence": [
        [
          1
        ]
      ],
      "explanations": [
        "2ばんの 文で けんが したこと。",
        "あきは みずを やった。",
        "ふたりで したのは はなを みたこと。"
      ],
      "hint": "「かたづけました」の まえを よもう。"
    },
    "review": "独自制作・第三者教材レビュー前"
  },
  {
    "skill": "指示語",
    "title": "「これ」は 何を さす？",
    "goal": "ことばを おきかえて、いみが とおるか たしかめる。",
    "example": {
      "lines": [
        "ゆいは、あおい しおりを つくりました。",
        "これを ともだちに わたしました。"
      ]
    },
    "steps": [
      {
        "label": "「これ」を みつける",
        "ids": [
          1
        ],
        "explanation": "「これ」が さしている ものを さがそう。"
      },
      {
        "label": "まえの 文を よむ",
        "ids": [
          0
        ],
        "explanation": "ゆいが つくったのは、あおい しおり。"
      },
      {
        "label": "ことばを おきかえる",
        "ids": [
          0,
          1
        ],
        "explanation": "「あおい しおりを ともだちに わたしました」と よむと、いみが とおる。"
      }
    ],
    "practice": {
      "lines": [
        "たくは かみに ちずを かきました。",
        "それを みて、みおは ばしょを たしかめました。"
      ],
      "prompt": "「それ」は 何を さす？",
      "options": [
        "みお。",
        "たくが かいた ちず。",
        "ばしょ。"
      ],
      "correct": 1,
      "evidence": [
        [
          0,
          1
        ],
        [
          0
        ]
      ],
      "explanations": [
        "みおは ちずを みた ひと。",
        "ちずに おきかえると 文の いみが とおる。",
        "ばしょは たしかめた こと。"
      ],
      "hint": "まえの 文で たくが かいた ものは？"
    },
    "review": "独自制作・第三者教材レビュー前"
  },
  {
    "skill": "接続語",
    "title": "つなぎことばを 読む",
    "goal": "前と後の文の関係を考えよう。",
    "example": {
      "lines": [
        "こうていで あそぶ つもりでした。",
        "しかし、雨が ふってきました。",
        "そこで、きょうしつで あそぶことに しました。"
      ]
    },
    "steps": [
      {
        "label": "つなぎことばを 見つける",
        "ids": [
          1,
          2
        ],
        "explanation": "「しかし」と「そこで」がある。"
      },
      {
        "label": "前と後の かんけいを 考える",
        "ids": [
          0,
          1
        ],
        "explanation": "「しかし」は、予定とちがうことが起きたときの つながり。"
      },
      {
        "label": "次に したことを たしかめる",
        "ids": [
          1,
          2
        ],
        "explanation": "「そこで」は、前のことを受けて 次の行動を つなぐ。"
      }
    ],
    "practice": {
      "lines": [
        "みんなで えを かきました。",
        "さらに、えの せつめいも かきました。"
      ],
      "prompt": "「さらに」は、どんな かんけいを しめす？",
      "options": [
        "前のことを やめる。",
        "前と 反対のことを いう。",
        "前のことに つけたす。"
      ],
      "correct": 2,
      "evidence": [
        [
          0,
          1
        ]
      ],
      "explanations": [
        "えを かいたことは やめていない。",
        "反対ではない。",
        "えに せつめいを つけたしている。"
      ],
      "hint": "えを かいたあと、もう 何を したかな。"
    },
    "review": "独自制作・第三者教材レビュー前"
  },
  {
    "skill": "語彙",
    "title": "知らない言葉を文から考える",
    "goal": "意味を前後から予想し、言い換えて確かめる。",
    "example": {
      "lines": [
        "予定より早く準備が終わった。",
        "係の人は、ほっとして笑顔になった。"
      ]
    },
    "steps": [
      {
        "label": "知らない言葉に注目",
        "ids": [
          1
        ],
        "explanation": "「ほっとして」の意味を考える。"
      },
      {
        "label": "前後の出来事を読む",
        "ids": [
          0,
          1
        ],
        "explanation": "準備が早く終わり、笑顔になった。"
      },
      {
        "label": "言い換えて確かめる",
        "ids": [
          1
        ],
        "explanation": "「安心して笑顔になった」と読むと場面に合う。"
      }
    ],
    "practice": {
      "lines": [
        "発表の途中で言葉を忘れた。",
        "けれども、友達の合図で落ち着きを取り戻した。"
      ],
      "prompt": "「落ち着きを取り戻した」とは、この場面でどういう意味？",
      "options": [
        "あわてていた気持ちが静まり、また落ち着いた。",
        "忘れたことが全部正しかった。",
        "友達の合図に腹を立てた。"
      ],
      "correct": 0,
      "evidence": [
        [
          0,
          1
        ]
      ],
      "explanations": [
        "前後の出来事に合う。",
        "正しさの話ではない。",
        "合図で助けられた場面。"
      ],
      "hint": "最初の様子と、合図の後の様子を比べよう。"
    },
    "review": "独自制作・第三者教材レビュー前"
  },
  {
    "skill": "理由",
    "title": "どうして、そうしたの？",
    "goal": "理由と結果を別々に見つけ、つなげる。",
    "example": {
      "lines": [
        "廊下の床がぬれていた。",
        "さきは、すべる人がいるかもしれないと思った。",
        "そこで、先生に知らせた。"
      ]
    },
    "steps": [
      {
        "label": "何をしたかを読む",
        "ids": [
          2
        ],
        "explanation": "さきは先生に知らせた。"
      },
      {
        "label": "その前の様子を読む",
        "ids": [
          0,
          1
        ],
        "explanation": "床がぬれ、すべる人を心配した。"
      },
      {
        "label": "理由と行動をつなぐ",
        "ids": [
          1,
          2
        ],
        "explanation": "すべる人を心配したから知らせた、と説明できる。"
      }
    ],
    "practice": {
      "lines": [
        "まいは、重い本を持った友達を見た。",
        "友達がドアを開けにくそうだったので、まいはドアを開けた。"
      ],
      "prompt": "まいがドアを開けた理由は？",
      "options": [
        "本を借りたかったから。",
        "友達がドアを開けにくそうだったから。",
        "ドアがこわれていたから。"
      ],
      "correct": 1,
      "evidence": [
        [
          1
        ],
        [
          0,
          1
        ]
      ],
      "explanations": [
        "本を借りるとは書いていない。",
        "「ので」の前に理由が書かれている。",
        "ドアがこわれたとは書いていない。"
      ],
      "hint": "「ので」の前を読もう。"
    },
    "review": "独自制作・第三者教材レビュー前"
  },
  {
    "skill": "条件",
    "title": "きまりを全部確かめる",
    "goal": "一つだけでなく、すべての条件を確認する。",
    "example": {
      "lines": [
        "本を借りられるのは昼休みです。",
        "一人2冊まで借りられます。",
        "本を借りるには貸出カードが必要です。"
      ]
    },
    "steps": [
      {
        "label": "いつ？",
        "ids": [
          0
        ],
        "explanation": "昼休みという時間の条件。"
      },
      {
        "label": "いくつ？ 何が必要？",
        "ids": [
          1,
          2
        ],
        "explanation": "2冊まで、カードが必要。"
      },
      {
        "label": "全部の条件を照合する",
        "ids": [
          0,
          1,
          2
        ],
        "explanation": "昼休みにカードを持って2冊以内を借りるなら、示された条件を満たす。"
      }
    ],
    "practice": {
      "lines": [
        "体験会は午後2時からです。",
        "参加するには、前の日までに申し込み、当日に筆記用具を持ってきます。"
      ],
      "prompt": "示された条件をすべて満たすのは？",
      "options": [
        "当日申し込み、午後2時に筆記用具を持って行く。",
        "前の日までに申し込むが、筆記用具は持って行かない。",
        "前の日までに申し込み、午後2時に筆記用具を持って行く。"
      ],
      "correct": 2,
      "evidence": [
        [
          0,
          1
        ]
      ],
      "explanations": [
        "申し込みの条件を満たさない。",
        "筆記用具の条件を満たさない。",
        "三つの条件にすべて合う。"
      ],
      "hint": "時刻・申し込み・持ち物を一つずつ見よう。"
    },
    "review": "独自制作・第三者教材レビュー前"
  },
  {
    "skill": "中心文",
    "title": "だいじな文を見つける",
    "goal": "具体例と、それらをまとめる考えを区別する。",
    "example": {
      "lines": [
        "教室には、本やノートが あります。",
        "体育館には、ボールやマットが あります。",
        "学校には、学習に使う いろいろな物が あります。"
      ]
    },
    "steps": [
      {
        "label": "具体的なものを 見つける",
        "ids": [
          0,
          1
        ],
        "explanation": "本、ノート、ボール、マットが 例。"
      },
      {
        "label": "例を まとめる 文を さがす",
        "ids": [
          2
        ],
        "explanation": "「学習に使う いろいろな物」が まとめ。"
      },
      {
        "label": "どの例にも 合うか 確かめる",
        "ids": [
          0,
          1,
          2
        ],
        "explanation": "教室と体育館の物を どちらも まとめている。"
      }
    ],
    "practice": {
      "lines": [
        "春にはチューリップがさきます。",
        "夏にはひまわりがさきます。",
        "季節によって、さく花がちがいます。"
      ],
      "prompt": "文章全体の内容をまとめた文は？",
      "options": [
        "3ばんの文。",
        "1ばんの文。",
        "2ばんの文。"
      ],
      "correct": 0,
      "evidence": [
        [
          2
        ],
        [
          0,
          1,
          2
        ]
      ],
      "explanations": [
        "春・夏の二つの例をまとめている。",
        "春だけの例。",
        "夏だけの例。"
      ],
      "hint": "どちらの例にも当てはまる文を探そう。"
    },
    "review": "独自制作・第三者教材レビュー前"
  },
  {
    "skill": "心情",
    "title": "気持ちはどこから分かる？",
    "goal": "人物の言葉や行動を根拠に、気持ちを考える。",
    "example": {
      "lines": [
        "あおいは、発表の前に何度も原稿を見直した。",
        "名前を呼ばれると、深く息を吸った。",
        "発表が終わり、友達の拍手を聞いて笑顔になった。"
      ]
    },
    "steps": [
      {
        "label": "はじめの行動を読む",
        "ids": [
          0,
          1
        ],
        "explanation": "何度も原稿を見直し、深く息を吸っている。緊張していたと考えられる。"
      },
      {
        "label": "後の行動を読む",
        "ids": [
          2
        ],
        "explanation": "拍手を聞いて笑顔になった。安心したりうれしくなったりしたと考えられる。"
      },
      {
        "label": "変化を説明する",
        "ids": [
          0,
          1,
          2
        ],
        "explanation": "行動の変化を根拠に、気持ちの変化を説明する。気持ちは描写から考えたもの。"
      }
    ],
    "practice": {
      "lines": [
        "れんは、作品が選ばれず、しばらく黙っていた。",
        "友達が「次も一緒に作ろう」と声をかけた。",
        "れんは顔を上げ、「うん」と笑った。"
      ],
      "prompt": "れんの気持ちの変化として自然なのは？",
      "options": [
        "最初から最後まで怒っていた。",
        "残念な気持ちから、次への前向きな気持ちへ変わった。",
        "友達と作ることが嫌になった。"
      ],
      "correct": 1,
      "evidence": [
        [
          0,
          1,
          2
        ],
        [
          0,
          2
        ]
      ],
      "explanations": [
        "最後に笑っている。",
        "黙っていた様子と、笑って返事をした変化に合う。",
        "次も一緒にという声に「うん」と笑って返事をした。"
      ],
      "hint": "最初の様子と最後の様子を比べよう。"
    },
    "review": "独自制作・第三者教材レビュー前"
  },
  {
    "skill": "構成",
    "title": "段落の仕事を見分ける",
    "goal": "話題・例・まとめの役割をつなげる。",
    "example": {
      "lines": [
        "道具の使いやすさは、使う人によって変わる。",
        "例えば、後ろの席からでも読める大きな文字の掲示は役立つ。",
        "このように、使う場面を考えて道具を工夫することが大切だ。"
      ]
    },
    "steps": [
      {
        "label": "何についての文章か",
        "ids": [
          0
        ],
        "explanation": "使いやすさという話題を示す。"
      },
      {
        "label": "どんな例で説明するか",
        "ids": [
          1
        ],
        "explanation": "文字の大きさという具体例を示す。"
      },
      {
        "label": "例から考えをまとめる",
        "ids": [
          2
        ],
        "explanation": "例をもとに、使う場面を考えることが大切とまとめる。"
      }
    ],
    "practice": {
      "lines": [
        "学校の案内を分かりやすくするには、情報の整理が役立つ。",
        "例えば、入口と通り道を大きく示すと、目的の場所を探しやすい。",
        "必要な情報を見つけやすくすることが大切である。"
      ],
      "prompt": "2ばんのまとまりは、文章の中でどんな役割？",
      "options": [
        "最初の考えを取り消す。",
        "文章に関係のない話をする。",
        "最初の考えを具体例で説明する。"
      ],
      "correct": 2,
      "evidence": [
        [
          0,
          1
        ],
        [
          0,
          1,
          2
        ]
      ],
      "explanations": [
        "考えを取り消していない。",
        "案内の例なので関係がある。",
        "入口や通り道の例が、情報の整理を説明している。"
      ],
      "hint": "「例えば」の前後を読もう。"
    },
    "review": "独自制作・第三者教材レビュー前"
  },
  {
    "skill": "事実と意見",
    "title": "記録と考えを分ける",
    "goal": "確かめたこと・予想・判断を混同しない。",
    "example": {
      "lines": [
        "月曜日に校庭で花が5本咲いていた。",
        "水曜日には8本咲いていた。",
        "係の人は、金曜日にはもっと咲くだろうと考えた。"
      ]
    },
    "steps": [
      {
        "label": "記録を確かめる",
        "ids": [
          0,
          1
        ],
        "explanation": "月曜5本、水曜8本はこの文章の観察記録。"
      },
      {
        "label": "予想を見つける",
        "ids": [
          2
        ],
        "explanation": "金曜日のことは、まだ観察していない予想。"
      },
      {
        "label": "分かる範囲を守る",
        "ids": [
          0,
          1,
          2
        ],
        "explanation": "2回の記録で確認できるのは5本から8本になったこと。金曜は追加の記録が必要。"
      }
    ],
    "practice": {
      "lines": [
        "月曜に本を借りた人は12人だった。",
        "木曜には15人だった。",
        "係は、来週も必ず増えると話した。"
      ],
      "prompt": "記録から確かめられることは？",
      "options": [
        "木曜は月曜より3人多かった。",
        "来週は必ず18人になる。",
        "係の工夫だけが増加の原因だった。"
      ],
      "correct": 0,
      "evidence": [
        [
          0,
          1
        ]
      ],
      "explanations": [
        "15−12＝3。記録の範囲で言える。",
        "来週はまだ記録がない。",
        "原因についての記録はない。"
      ],
      "hint": "数値で記録された二日を比べよう。"
    },
    "review": "独自制作・第三者教材レビュー前"
  },
  {
    "skill": "要旨",
    "title": "筆者の伝えたいことをまとめる",
    "goal": "具体例の共通点から、文章全体の中心をつかむ。",
    "example": {
      "lines": [
        "道具を選ぶときは、使う目的を考えたい。",
        "小さな文字を読むには、文字を拡大する道具が役立つ場合がある。",
        "両手がふさがる場面なら、置いて使える道具が役立つ場合もある。",
        "道具の便利さは、使う人と場面に合わせて考えることが大切だ。"
      ]
    },
    "steps": [
      {
        "label": "話題をつかむ",
        "ids": [
          0
        ],
        "explanation": "道具を選ぶときの考え方。"
      },
      {
        "label": "例の共通点を考える",
        "ids": [
          1,
          2
        ],
        "explanation": "どちらも必要な場面に合った道具を選んでいる。"
      },
      {
        "label": "中心の主張を確かめる",
        "ids": [
          3
        ],
        "explanation": "使う人と場面に合わせることが筆者の中心の主張。"
      }
    ],
    "practice": {
      "lines": [
        "予定を立てるとき、変更できる時間を少し残すとよい。",
        "仕事が長引いたときに対応できる。",
        "ただし空き時間が多すぎると、必要な仕事が終わらないこともある。",
        "目的に合う余裕を用意し、経験から見直すことが大切だ。"
      ],
      "prompt": "文章全体の要旨として最も適切なものは？",
      "options": [
        "予定のすべてを空き時間にする。",
        "目的に合った余裕を用意し、使った経験から見直す。",
        "予定を決めたら何があっても変えない。"
      ],
      "correct": 1,
      "evidence": [
        [
          0,
          2,
          3
        ],
        [
          3
        ]
      ],
      "explanations": [
        "多すぎる余裕の問題を述べている。",
        "目的と見直しの両方を含む中心の考え。",
        "変更できる余裕を用意すると述べている。"
      ],
      "hint": "最初と最後の主張、途中の注意点をつなごう。"
    },
    "review": "独自制作・第三者教材レビュー前"
  },
  {
    "skill": "表現",
    "title": "言葉の働きを考える",
    "goal": "描写や繰り返しがどんな印象を作るか、文脈から考える。",
    "example": {
      "lines": [
        "出発の朝、空は灰色に見えた。",
        "初めての場所へ行くのが心配で、空を見上げていた。",
        "帰り道、同じ空を見ても、明日が楽しみに思えた。"
      ]
    },
    "steps": [
      {
        "label": "繰り返される表現を探す",
        "ids": [
          0,
          2
        ],
        "explanation": "朝と帰りに空が描かれている。"
      },
      {
        "label": "人物の状況と結ぶ",
        "ids": [
          1,
          2
        ],
        "explanation": "心配していた人物が、楽しみを感じるようになった。"
      },
      {
        "label": "表現の働きを考える",
        "ids": [
          0,
          1,
          2
        ],
        "explanation": "同じ空の描写が、人物の見方や気持ちの変化を伝える。"
      }
    ],
    "practice": {
      "lines": [
        "初めの練習で、机の上の白い紙がとても広く感じられた。",
        "何を描けばよいか分からなかった。",
        "練習を続け、最後には白い紙が新しい絵を描ける場所に思えた。"
      ],
      "prompt": "「白い紙」を初めと最後で描く働きは？",
      "options": [
        "紙の大きさが変わったと示す。",
        "白い紙の色を説明する。",
        "同じ紙に対する人物の見方の変化を示す。"
      ],
      "correct": 2,
      "evidence": [
        [
          0,
          1,
          2
        ],
        [
          0,
          2
        ]
      ],
      "explanations": [
        "紙の大きさが変化した記述はない。",
        "色だけが中心ではない。",
        "困惑から可能性を感じる変化を同じ紙で伝えている。"
      ],
      "hint": "紙そのものではなく、人物の感じ方に注目。"
    },
    "review": "独自制作・第三者教材レビュー前"
  },
  {
    "skill": "資料比較",
    "title": "数値と条件をそろえて比べる",
    "goal": "数値・単位・対象・条件を読み、言える範囲を守る。",
    "example": {
      "lines": [
        "Aの日は20人中10人が図書室を利用した。",
        "Bの日は10人中6人が図書室を利用した。",
        "調査は別の日で、天気などの条件は記録していない。"
      ]
    },
    "steps": [
      {
        "label": "数値と分母を確かめる",
        "ids": [
          0,
          1
        ],
        "explanation": "利用した人数だけでなく、調査した人数も読む。"
      },
      {
        "label": "同じ見方で比較する",
        "ids": [
          0,
          1
        ],
        "explanation": "10÷20＝50％、6÷10＝60％。人数と割合は別。"
      },
      {
        "label": "条件と限界を読む",
        "ids": [
          2
        ],
        "explanation": "割合が異なる原因は、この記録では分からない。"
      }
    ],
    "practice": {
      "lines": [
        "Aの組は30人中15人が体験会を希望した。",
        "Bの組は20人中12人が希望した。",
        "別の条件の影響は調べていない。"
      ],
      "prompt": "希望した割合について正しい説明は？",
      "options": [
        "Aは50％、Bは60％。",
        "Aは60％、Bは50％。",
        "Aは15人なので割合もBより必ず高い。"
      ],
      "correct": 0,
      "evidence": [
        [
          0,
          1
        ]
      ],
      "explanations": [
        "15÷30＝50％、12÷20＝60％。",
        "割合を逆にしている。",
        "人数と割合は別。"
      ],
      "hint": "希望人数を、それぞれの組の人数で割ろう。"
    },
    "review": "独自制作・第三者教材レビュー前"
  },
  {
    "skill": "複数解釈",
    "title": "別の読み方も本文で確かめる",
    "goal": "一つの解釈だけでなく、根拠を示せる考えを比べる。",
    "example": {
      "lines": [
        "みなは、友達の発表が終わると拍手した。",
        "そのあと、自分の原稿をもう一度見直した。"
      ]
    },
    "steps": [
      {
        "label": "行動の事実を読む",
        "ids": [
          0,
          1
        ],
        "explanation": "拍手したこと、原稿を見直したことが書かれている。"
      },
      {
        "label": "二つの見方を考える",
        "ids": [
          0,
          1
        ],
        "explanation": "友達を応援する気持ち、次の自分の発表を準備する気持ちの両方が考えられる。"
      },
      {
        "label": "本文にない断定を避ける",
        "ids": [
          0,
          1
        ],
        "explanation": "どちらも考え方の例。実際の気持ちを一つに断定しない。"
      }
    ],
    "practice": {
      "lines": [
        "かいは、友達の作品を見て「すごいね」と言った。",
        "そのあと、自分の作品にも手を加えた。"
      ],
      "prompt": "本文から考えられる二つの見方を、どのように確かめるとよい？",
      "options": [
        "自分が好きな方を、本文と関係なく正しいと決める。",
        "友達の作品への感心と、自分も工夫したい気持ちを、言葉や行動から考える。",
        "友達の作品を必ず嫌っていたと決める。"
      ],
      "correct": 1,
      "evidence": [
        [
          0,
          1
        ]
      ],
      "explanations": [
        "本文の根拠が必要。",
        "二つの考えを言葉と行動に結びつけている。気持ちの断定ではない。",
        "嫌っていたと断定する根拠はない。"
      ],
      "hint": "「すごいね」と、その後の行動を両方読もう。"
    },
    "review": "独自制作・第三者教材レビュー前"
  }
];
function miniLessons(passages,grade=null){const skills=new Set(passages.filter(p=>grade===null||p.grade===grade).flatMap(p=>p.questions.map(q=>q.skill)));return MINI_LESSONS.filter(l=>skills.has(l.skill));}
function findMini(skill){return MINI_LESSONS.find(l=>l.skill===skill)||null;}
function miniResult(l,selected,answer){
 if(!l||!Array.isArray(selected)||!Number.isInteger(answer)||answer<0||answer>=l.practice.options.length)return null;
 const n=l.practice.lines.length;
 if(selected.some(i=>!Number.isInteger(i)||i<0||i>=n))return null;
 const a=[...new Set(selected)],sets=l.practice.evidence;
 return {answer:answer===l.practice.correct,evidence:sets.some(s=>s.length===a.length&&s.every(i=>a.includes(i)))?'exact':sets.some(s=>s.every(i=>a.includes(i)))?'extra':sets.some(s=>s.some(i=>a.includes(i)))?'partial':'missing'};
}
function miniTransfer(passages,state,skill,grade=null){const items=passages.filter(p=>grade===null||p.grade===grade).flatMap(p=>p.questions.filter(q=>q.skill===skill).map(q=>({p,q})));return recommend(items,state);}

const api={VERSION,KEY,SKILLS,fresh,evidence,result,sanitize,indexOf,latestFor,reviewIds,stats,inspectBackup,readStorage,writeStorage,normalizeStudyCode,resolveStudyCode,recommend,learningStatus,learningProfile,learningPlan,courseTracks,findCourse,courseProgress,courseNext,techniqueMap,familySummary,miniLessons,findMini,miniResult,miniTransfer};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.Engine=api;
})(globalThis);
