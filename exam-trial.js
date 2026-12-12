/* Independent practice sessions. No storage or network access; time source injected for tests. */
(function(g){'use strict';
const levels=[
  {
    "id": "basic",
    "label": "基礎",
    "subtitle": "700字前後から",
    "description": "短めの長文で、問いと根拠を対応させる練習。まずは時間制限なしでもOK。",
    "goal": "問いに合う答えと、それを支える文を結びつける。",
    "steps": ["時間制限なしで1本文を読む", "答えと根拠の文を見直す", "2本文の総合演習に挑戦する"]
  },
  {
    "id": "standard",
    "label": "標準",
    "subtitle": "1,500〜1,800字級",
    "description": "文章の中心や人物の心情を読み、条件に合う記述にも挑戦。",
    "goal": "文章の中心や心情を読み取り、根拠を使って記述する。",
    "steps": ["物語と説明文を1本文ずつ読む", "記述を解答例と観点で確かめる", "2本文を続けて解く練習をする"]
  },
  {
    "id": "advanced",
    "label": "発展",
    "subtitle": "1,700〜2,900字級",
    "description": "複数の根拠、前後の関係、筆者の考えを比較して整理する。",
    "goal": "複数の文をつないで、筆者の考えや人物の変化を説明する。",
    "steps": ["前後の文や段落のつながりを読む", "別の本文でも同じ読み方を試す", "2本文で根拠と記述を整理する"]
  },
  {
    "id": "hard",
    "label": "難関",
    "subtitle": "3,000字級・総合",
    "description": "複雑な論証や人物の変化、140〜200字の記述まで扱う。",
    "goal": "長い文章全体のつながりを読み、条件に沿って自分の言葉で説明する。",
    "steps": ["説明文と物語を1本文ずつ読む", "複数の根拠と記述の観点を確かめる", "2本文の総合演習で時間の使い方を試す"]
  }
];
const sets=[
  {
    "id": "ET01",
    "level": "hard",
    "title": "説明文・情報の限界",
    "passageIds": [
      "S13-T73"
    ],
    "minutes": 20
  },
  {
    "id": "ET02",
    "level": "hard",
    "title": "物語文・心情と表現",
    "passageIds": [
      "S13-T74"
    ],
    "minutes": 20
  },
  {
    "id": "ET03",
    "level": "hard",
    "title": "長文2本文・総合実戦",
    "passageIds": [
      "S13-T73",
      "S13-T74"
    ],
    "minutes": 40
  },
  {
    "id": "ET04",
    "level": "basic",
    "title": "説明文・道具と工夫",
    "passageIds": [
      "S13-T29"
    ],
    "minutes": 8
  },
  {
    "id": "ET05",
    "level": "basic",
    "title": "物語文・人物の気持ち",
    "passageIds": [
      "S13-T30"
    ],
    "minutes": 8
  },
  {
    "id": "ET06",
    "level": "basic",
    "title": "説明文・記録を読む",
    "passageIds": [
      "S13-T31"
    ],
    "minutes": 8
  },
  {
    "id": "ET07",
    "level": "basic",
    "title": "基礎総合・説明文と物語",
    "passageIds": [
      "S13-T29",
      "S13-T30"
    ],
    "minutes": 16
  },
  {
    "id": "ET08",
    "level": "standard",
    "title": "物語文・時計の意味",
    "passageIds": [
      "S13-T55"
    ],
    "minutes": 14
  },
  {
    "id": "ET09",
    "level": "standard",
    "title": "説明文・余白の意味",
    "passageIds": [
      "S13-T56"
    ],
    "minutes": 14
  },
  {
    "id": "ET10",
    "level": "standard",
    "title": "説明文・数字と人",
    "passageIds": [
      "S13-T57"
    ],
    "minutes": 14
  },
  {
    "id": "ET11",
    "level": "standard",
    "title": "物語文・地図と心情",
    "passageIds": [
      "S13-T62"
    ],
    "minutes": 15
  },
  {
    "id": "ET12",
    "level": "standard",
    "title": "説明文・伝統と変化",
    "passageIds": [
      "S13-T65"
    ],
    "minutes": 15
  },
  {
    "id": "ET13",
    "level": "standard",
    "title": "標準総合・心情と要旨",
    "passageIds": [
      "S13-T55",
      "S13-T56"
    ],
    "minutes": 28
  },
  {
    "id": "ET14",
    "level": "advanced",
    "title": "説明文・模型と限界",
    "passageIds": [
      "S13-T64"
    ],
    "minutes": 16
  },
  {
    "id": "ET15",
    "level": "advanced",
    "title": "物語文・一拍の意味",
    "passageIds": [
      "S13-T68"
    ],
    "minutes": 16
  },
  {
    "id": "ET16",
    "level": "advanced",
    "title": "物語文・橋と心情",
    "passageIds": [
      "S13-T69"
    ],
    "minutes": 17
  },
  {
    "id": "ET17",
    "level": "advanced",
    "title": "物語文・灯りと描写",
    "passageIds": [
      "S13-T70"
    ],
    "minutes": 19
  },
  {
    "id": "ET18",
    "level": "advanced",
    "title": "物語文・ページと視点",
    "passageIds": [
      "S13-T71"
    ],
    "minutes": 19
  },
  {
    "id": "ET19",
    "level": "advanced",
    "title": "説明文・便利さと論証",
    "passageIds": [
      "S13-T72"
    ],
    "minutes": 19
  },
  {
    "id": "ET20",
    "level": "advanced",
    "title": "発展総合・心情と論証",
    "passageIds": [
      "S13-T69",
      "S13-T64"
    ],
    "minutes": 33
  }
];
const count=v=>Array.from(String(v??'').replace(/\s/gu,'')).length;
function resolve(P,id){const set=sets.find(x=>x.id===id);if(!set||!Array.isArray(P))return null;const passages=set.passageIds.map(id=>P.find(p=>p.id===id));if(passages.some(p=>!p?.paragraphs?.length||!p.questions?.length||p.questions.some(q=>!['objective','writing'].includes(q.mode))))return null;const items=passages.flatMap(p=>p.questions.map(q=>({p,q})));if(new Set(items.map(x=>x.q.id)).size!==items.length)return null;return {...set,passages,items};}
function catalog(P,level='all'){if(level!=='all'&&!levels.some(x=>x.id===level))return [];return sets.filter(x=>level==='all'||x.level===level).map(x=>resolve(P,x.id)).filter(Boolean).map(t=>({id:t.id,level:t.level,title:t.title,minutes:t.minutes,passageIds:t.passages.map(p=>p.id),titles:t.passages.map(p=>p.title),grades:[...new Set(t.passages.map(p=>p.grade))].sort((a,b)=>a-b),characters:t.passages.reduce((n,p)=>n+p.segments.reduce((sum,s)=>sum+count(s.text),0),0),total:t.items.length,objective:t.items.filter(x=>x.q.mode==='objective').length,writing:t.items.filter(x=>x.q.mode==='writing').length}));}
function start(P,id,timed,now){const set=resolve(P,id);if(!set||typeof timed!=='boolean'||!Number.isFinite(now))return null;return {set,timed,started:now,deadline:timed?now+set.minutes*60000:null,ended:null,reason:null,index:0,reviewIndex:0,records:set.items.map(()=>({answer:null,selected:[],draft:'',flag:false,checks:[]}))};}
const active=s=>!!s&&s.ended===null;
function remaining(s,now){if(!s?.timed)return null;return Math.max(0,Math.ceil((s.deadline-(s.ended??now))/1000));}
function elapsed(s,now){return Math.max(0,Math.floor(((s.ended??now)-s.started)/1000));}
function finish(s,now){if(!active(s)||!Number.isFinite(now))return false;const expired=s.timed&&now>=s.deadline;s.ended=expired?s.deadline:Math.max(s.started,now);s.reason=expired?'time':'submitted';return true;}
function tick(s,now){return active(s)&&s.timed&&Number.isFinite(now)&&now>=s.deadline?finish(s,now):false;}
function editable(s,now){if(!active(s)||!Number.isFinite(now))return false;tick(s,now);return active(s);}
function navigate(s,index,now){if(!editable(s,now)||!Number.isInteger(index)||index<0||index>=s.set.items.length)return false;s.index=index;return true;}
function edit(s,kind,value,now){if(!editable(s,now))return false;const {p,q}=s.set.items[s.index],r=s.records[s.index];if(kind==='answer'&&q.mode==='objective'&&(value===null||Number.isInteger(value)&&value>=0&&value<q.options.length))r.answer=value;else if(kind==='evidence'&&p.segments.some(x=>x.id===value))r.selected=r.selected.includes(value)?r.selected.filter(x=>x!==value):[...r.selected,value];else if(kind==='draft'&&q.mode==='writing'&&typeof value==='string')r.draft=value.slice(0,1000);else if(kind==='flag')r.flag=!r.flag;else return false;return true;}
function answered(item,r){return item.q.mode==='objective'?r.answer!==null:count(r.draft)>0;}
function progress(s){return {total:s.set.items.length,answered:s.set.items.filter((x,i)=>answered(x,s.records[i])).length,flagged:s.records.filter(r=>r.flag).length,evidence:s.records.filter(r=>r.selected.length>0).length};}
function summary(s,E){if(!s||active(s)||!E?.result)return null;const rows=s.set.items.map((item,i)=>{const {p,q}=item,r=s.records[i],done=answered(item,r),result=E.result(q,r.selected,r.answer);return {p,q,r,done,answer:q.mode==='objective'&&done?result.answer:null,evidence:r.selected.length?result.evidence:'unanswered',length:q.mode==='writing'?count(r.draft):null};});const obj=rows.filter(x=>x.q.mode==='objective'),writing=rows.filter(x=>x.q.mode==='writing'),selected=rows.filter(x=>x.r.selected.length);return {rows,total:rows.length,objective:{total:obj.length,answered:obj.filter(x=>x.done).length,correct:obj.filter(x=>x.answer===true).length,incorrect:obj.filter(x=>x.answer===false).length,unanswered:obj.filter(x=>!x.done).length},evidence:{total:rows.length,selected:selected.length,exact:selected.filter(x=>x.evidence==='exact').length,extra:selected.filter(x=>x.evidence==='extra').length,partial:selected.filter(x=>x.evidence==='partial').length,missing:selected.filter(x=>x.evidence==='missing').length,unanswered:rows.length-selected.length},writing:{total:writing.length,answered:writing.filter(x=>x.done).length,within:writing.filter(x=>x.done&&x.length>=x.q.rubric.min&&x.length<=x.q.rubric.max).length,unanswered:writing.filter(x=>!x.done).length},flagged:rows.filter(x=>x.r.flag).length};}
function check(s,index,criterion){if(!s||active(s)||!Number.isInteger(index)||!Number.isInteger(criterion))return false;const q=s.set.items[index]?.q,r=s.records[index];if(q?.mode!=='writing'||!answered(s.set.items[index],r)||criterion<0||criterion>=q.rubric.criteria.length)return false;r.checks=r.checks.includes(criterion)?r.checks.filter(i=>i!==criterion):[...r.checks,criterion];return true;}

/* Observations are specific to this session, not a diagnosis of ability. */
const REVIEW_RULES={
 answer:{label:'答えの読み比べ',tip:'問いの条件を確かめ、選択肢の一部だけで決めず本文と照らし合わせよう。'},
 evidence:{label:'根拠をつなぐ',tip:'答えを支える文を探し、複数の文が必要か、選んだ文が多すぎないかを確かめよう。'},
 writing:{label:'記述の字数と構成',tip:'結論、根拠、理由の順で整理し、字数の目安に合わせよう。内容は解答例と観点で自分で確認する。'},
 flag:{label:'見直し印の問題',tip:'自分で迷ったところを、もう一度本文から考えよう。'},
 unanswered:{label:'未回答から再開',tip:'時間制限なしで一問ずつ取り組もう。未回答の理由はこの記録からは判断しない。'}
};
function reviewPlan(s,E,P,limit=5){
 const v=summary(s,E);if(!v||!Array.isArray(P))return [];const max=Math.max(0,Math.min(5,Number.isInteger(limit)?limit:5)),used=new Set(),chosen=[],kinds=Object.keys(REVIEW_RULES),evidenceLabel={unanswered:'根拠が未選択',extra:'根拠例を含むが追加の文も選んだ',partial:'根拠例と一部一致',missing:'選んだ文が根拠例と一致しなかった'};
 const candidates=v.rows.map((x,index)=>{const {q,r,done}=x,notes=[];if(x.answer===false)notes.push({kind:'answer',text:'選択式の答えが一致しなかった'});if(done&&x.evidence!=='exact'&&evidenceLabel[x.evidence]||r.selected.length&&x.evidence!=='exact'&&evidenceLabel[x.evidence])notes.push({kind:'evidence',text:evidenceLabel[x.evidence]});if(q.mode==='writing'&&done&&(x.length<q.rubric.min||x.length>q.rubric.max))notes.push({kind:'writing',text:'記述 '+x.length+'字／目安 '+q.rubric.min+'〜'+q.rubric.max+'字'});if(r.flag)notes.push({kind:'flag',text:'自分で見直し印を付けた'});if(!done)notes.push({kind:'unanswered',text:'未回答（不正解には含めない）'});return {index,x,notes};});
 function choose(c,kind){if(!c||chosen.length>=max||used.has(c.index))return false;chosen.push({...c,kind});used.add(c.index);return true;}
 for(const k of kinds){if(chosen.length>=max)break;const c=candidates.find(c=>!used.has(c.index)&&c.notes.some(n=>n.kind===k));choose(c,k);}
 // More than one suggestion is useful for different skills, but do not fill an empty attempt with repeated blank items.
 for(const k of ['answer','evidence','writing','flag'])for(const c of candidates){if(chosen.length>=max)break;if(c.notes.some(n=>n.kind===k)&&!chosen.some(v=>v.kind===k&&v.x.q.skill===c.x.q.skill))choose(c,k);}
 const trialPassages=new Set(s.set.passages.map(p=>p.id)),trialIds=new Set(s.set.items.map(x=>x.q.id)),targets=new Set(),targetPassages=new Set();
 return chosen.map(({index,x,kind,notes})=>{
  const {p,q}=x,rule=REVIEW_RULES[kind];
  // The one-question trial renderer handles paragraph-based texts only.
  const pool=P.filter(z=>z.grade>=4&&z.paragraphs?.length&&!trialPassages.has(z.id)).flatMap(z=>z.questions.filter(y=>y.skill===q.skill&&y.mode===q.mode&&!trialIds.has(y.id)&&!targets.has(y.id)&&(y.mode!=='writing'||y.rubric?.criteria?.length)).map(y=>({p:z,q:y})));
  const lengthGap=y=>q.mode==='writing'?Math.abs((q.rubric.min+q.rubric.max)-(y.q.rubric.min+y.q.rubric.max)):0;
  pool.sort((a,b)=>Number(targetPassages.has(a.p.id))-Number(targetPassages.has(b.p.id))||Number(a.p.grade!==p.grade)-Number(b.p.grade!==p.grade)||Number(a.p.genre!==p.genre)-Number(b.p.genre!==p.genre)||Math.abs(a.p.grade-p.grade)-Math.abs(b.p.grade-p.grade)||lengthGap(a)-lengthGap(b)||a.q.id.localeCompare(b.q.id));
  // For an unanswered item, finish that item rather than infer a weak skill. For an explicit flag, revisit the marked item.
  const match=(kind==='unanswered'||kind==='flag')?null:pool[0],target=match||{p,q};targets.add(target.q.id);targetPassages.add(target.p.id);
  return {index,kind,label:rule.label,tip:rule.tip,skill:q.skill,sourceId:q.id,sourceTitle:p.title,notes:notes.map(n=>n.text),targetId:target.q.id,targetTitle:target.p.title,targetGrade:target.p.grade,targetMode:target.q.mode,same:!match};
 });
}
function startReview(P,id,now){if(!Array.isArray(P)||!Number.isFinite(now))return null;const p=P.find(x=>x.paragraphs?.length&&x.questions.some(q=>q.id===id)),q=p?.questions.find(q=>q.id===id);if(!p||!q||!['objective','writing'].includes(q.mode)||q.mode==='writing'&&!q.rubric?.criteria?.length)return null;return {set:{id:'review-'+q.id,title:'個別復習：'+p.title,passages:[p],items:[{p,q}],minutes:null},timed:false,started:now,deadline:null,ended:null,reason:null,index:0,reviewIndex:0,records:[{answer:null,selected:[],draft:'',flag:false,checks:[]}]};}

/* Page-session progress only. Retain result references, never write learning storage. */
function memorable(s){
 const definition=sets.find(x=>x.id===s?.set?.id);
 if(!definition||s.set.level!==definition.level||!Number.isFinite(s.ended)||!Array.isArray(s.set.items)||!Array.isArray(s.records)||s.set.items.length!==s.records.length||!s.records.length)return false;
 if(!Array.isArray(s.set.passages)||s.set.passages.length!==definition.passageIds.length||s.set.passages.some((p,i)=>p?.id!==definition.passageIds[i]))return false;
 if(s.set.items.some((item,i)=>!item?.q||!s.records[i]||!Array.isArray(s.records[i].selected)||!['objective','writing'].includes(item.q.mode)))return false;
 return progress(s).answered>0;
}
function remembered(history){
 const latest=new Map();
 for(const s of Array.isArray(history)?history:[])if(memorable(s)){latest.delete(s.set.id);latest.set(s.set.id,s);}
 return [...latest.values()];
}
function remember(history,s){
 const previous=Array.isArray(history)?history:[],kept=remembered(previous);
 if(memorable(s)&&!kept.includes(s)){const old=kept.findIndex(x=>x.set.id===s.set.id);if(old!==-1)kept.splice(old,1);kept.push(s);}
 return kept.length===previous.length&&kept.every((x,i)=>x===previous[i])?previous:kept;
}
function journey(P,E,history=[]){
 const saved=new Map(remembered(history).map(s=>[s.set.id,s])),available=catalog(P);
 return levels.map(level=>{
  const route=available.filter(x=>x.level===level.id).map(t=>{
   const s=saved.get(t.id),answered=s?progress(s).answered:0,plan=s?reviewPlan(s,E,P):[],keys=new Set(plan.map(x=>x.sourceId+'|'+x.targetId)),done=new Set(Array.isArray(s?.reviewCompleted)?s.reviewCompleted:[]);
   return {...t,status:!s?'new':answered===t.total?'submitted':'partial',answered,reviewTotal:keys.size,reviewWorked:[...keys].filter(key=>done.has(key)).length};
  });
  // Partial submissions remain an optional revisit even after the sampled review proposals are worked.
  const review=route.find(x=>x.status==='partial'||x.reviewWorked<x.reviewTotal),fresh=route.find(x=>x.status==='new');
  return {...level,total:route.length,attempted:route.filter(x=>x.status!=='new').length,answeredAll:route.filter(x=>x.status==='submitted').length,reviewTotal:route.reduce((n,x)=>n+x.reviewTotal,0),reviewWorked:route.reduce((n,x)=>n+x.reviewWorked,0),sets:route,next:review?{id:review.id,kind:'review'}:fresh?{id:fresh.id,kind:'start'}:null};
 });
}

function format(seconds){const n=Math.max(0,Math.floor(seconds||0));return String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');}
const api={levels,sets,resolve,catalog,start,active,remaining,elapsed,finish,tick,navigate,edit,answered,progress,summary,check,reviewPlan,startReview,remember,journey,format,count};if(typeof module==='object'&&module.exports)module.exports=api;g.ExamTrial=api;
})(globalThis);
