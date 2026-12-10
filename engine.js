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
 return COURSE_TRACKS.filter(t=>t.kind===kind&&(kind==='exam'||grade===null||t.grade===grade)).map(t=>({...t,items:t.passageIds.flatMap(id=>{const p=passages.find(p=>p.id===id);return p?p.questions.map(q=>({p,q})):[]})}));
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

const api={VERSION,KEY,SKILLS,fresh,evidence,result,sanitize,indexOf,latestFor,reviewIds,stats,inspectBackup,readStorage,writeStorage,normalizeStudyCode,resolveStudyCode,recommend,learningStatus,learningProfile,learningPlan,courseTracks,findCourse,courseProgress,courseNext,techniqueMap,familySummary};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.Engine=api;
})(globalThis);
