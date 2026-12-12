/* S13 print studio. Pure HTML rendering; no storage, external requests, tracking or grading. */
(function(g){'use strict';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const code=q=>String(q.id);
const sample={
 id:'S13-SAMPLE-01',grade:5,genre:'複数資料',title:'みんなに伝わる掲示を考えよう',course:'sample',difficulty:'学習パック試作・独自追加教材',
 source:'独自制作・架空の学級記録（実測値ではない）',review:'内部作問・第三者レビュー待ち',rights:'第三者素材なし・販売未承認',
 segments:[
 {id:'s1',text:'ある学級では、当番の予定を掲示する場所を、教室の後ろの壁から入口の横に変えた。変更の前と後で、予定を自分で確認できた児童の人数を調べた。'},
 {id:'s2',text:'変更前と変更後はそれぞれ一日の記録で、当番表の文字の大きさや色は同じだった。'},
 {id:'s3',text:'変更前：30人中18人が自分で確認できた。'},
 {id:'s4',text:'変更後：30人中24人が自分で確認できた。'},
 {id:'s5',text:'係の児童：人数が増えたので、掲示の場所だけが原因だと思う。'},
 {id:'s6',text:'先生：一日ずつの記録だけでは、曜日やほかの条件の影響は分からないね。別の日にも同じ方法で調べよう。'}],
 sources:[
 {id:'d1',kind:'text',title:'資料A　掲示の工夫（架空）',segmentIds:['s1','s2']},
 {id:'d2',kind:'table',title:'資料B　予定を自分で確認できた人数（架空）',columns:['記録','確認できた人数','学級人数'],rows:[['変更前',18,30],['変更後',24,30]],unit:'人',segmentIds:['s3','s4']},
 {id:'d3',kind:'text',title:'資料C　係と先生の話',segmentIds:['s5','s6']}],
 questions:[
 {id:'S13-SAMPLE-01-Q1',skill:'資料比較',mode:'objective',prompt:'変更の前後で、自分で予定を確認できた児童は何人増えたか。',options:['4人','6人','12人'],correct:1,evidence:[['s3','s4']],hint:'変更後から変更前を引こう。',reasons:['24−18は4ではない。','24−18＝6人。','12人ではない。'],explanation:'変更前18人、変更後24人なので、6人増えた。'},
 {id:'S13-SAMPLE-01-Q2',skill:'事実と意見',mode:'objective',prompt:'掲示の場所だけが人数の増加の原因だと断定できないのはなぜか。',options:['学級人数が前後で異なるから。','掲示を変えた後の記録がないから。','一日ずつの記録で、曜日など他の条件の影響が分からないから。'],correct:2,evidence:[['s2','s6'],['s2','s5','s6']],hint:'記録の期間と先生の話を比べよう。',reasons:['学級人数はどちらも30人。','変更後の24人という記録がある。','記録の範囲を越えて原因を断定できない。'],explanation:'一日ずつの調査では、場所の変更以外の条件の影響が残る可能性がある。'},
 {id:'S13-SAMPLE-01-Q3',skill:'資料比較',mode:'writing',prompt:'確認できた人数の変化を示し、場所だけが原因かどうかを判断し、次に何を調べるかを80〜120字で説明しよう。',options:['自分の言葉で記述する'],correct:null,evidence:[['s2','s3','s4','s6']],hint:'数字→判断の限界→次の調査の順にまとめよう。',reasons:['自分の記述を観点に沿って確かめる。'],explanation:'数値と根拠、判断できる範囲を示す。',rubric:{min:80,max:120,sample:'掲示の場所を変える前は30人中18人、変えた後は24人が予定を確認できた。6人増えたが、一日ずつの記録では場所だけが原因とは言えない。曜日などの条件も記録し、別の日にも同じ方法で調べたい。',criteria:['18人から24人、6人増えたと示した。','一日ずつの記録なので場所だけを原因と断定できないと説明した。','別の日にも同じ方法で調べるなど具体的な提案を書いた。']}}
 ],
 reviewIds:['S13-T24-Q1','S13-T31-Q3','S13-T37-Q2']
};
const groups={basic:'学年別・基本','middle-grade':'中学年・語彙と読解',training:'指示語・接続語',exam:'受験発展','choice-lab':'選択肢分析','long-read':'長文読解',aptitude:'適性検査型',transfer:'教科横断',information:'情報の吟味'};
function catalog(passages,grade=null,course=null){return passages.filter(p=>(!grade||p.grade===grade)&&(!course||(p.course||'basic')===course));}
function courseOf(p){return p.course||'basic';}
function groupName(p){return groups[courseOf(p)]||'学年別・基本';}
function questionSelection(p,qid){return qid?p.questions.filter(q=>q.id===qid):p.questions.slice();}
function textRenderer(p,ruby){return s=>g.ReadingAid?.render?g.ReadingAid.render(s,ruby&&p.grade<=2):esc(s);}
function evidenceGroups(q){return q.mode==='open'?q.options.map((o,i)=>({label:o,sets:q.evidence[String(i)]||[]})):[{label:null,sets:q.evidence||[]}];}
function rowsFor(p,ids){return ids.map(id=>p.segments.find(s=>s.id===id)).filter(Boolean);}
function evidenceNumber(p,id){return p.segments.findIndex(s=>s.id===id)+1;}
function seg(p,s,t){return '<p class="ws-segment"><span class="ws-no">'+evidenceNumber(p,s.id)+'</span> '+t(s.text)+'</p>';}
function bars(d){const scales=d.kind==='compare-bar'?d.scales:d.kind==='bar'?[{min:0,max:d.max,label:'尺度 0〜'+d.max+(d.unit||'')}]:[];return scales.length?'<div class="ws-charts">'+scales.map(s=>'<figure class="ws-chart"><figcaption>'+esc(s.label)+'</figcaption><div class="ws-axis"><span>'+esc(s.min)+esc(d.unit)+'</span><span>'+esc(s.max)+esc(d.unit)+'</span></div>'+d.rows.map(row=>'<div class="ws-bar-row"><span>'+esc(row[0])+'</span><strong>'+esc(row[1])+esc(d.unit)+'</strong><div class="ws-bar-track" aria-hidden="true"><span style="width:'+Math.max(0,Math.min(100,(row[1]-s.min)/(s.max-s.min)*100))+'%"></span></div></div>').join('')+'</figure>').join('')+'</div>':'';}
function sourceTable(p,d,t){return '<div class="ws-table-box">'+bars(d)+'<table class="ws-table"><caption>'+esc(d.title)+'</caption><thead><tr><th scope="col">番号</th>'+d.columns.map(x=>'<th scope="col">'+esc(x)+'</th>').join('')+'</tr></thead><tbody>'+d.rows.map((r,i)=>'<tr><th scope="row">'+evidenceNumber(p,d.segmentIds[i])+'</th>'+r.map((x,j)=>'<td>'+t(String(x)+(j>0?(d.unit||''):''))+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';}
function passage(p,t){if(p.sources)return p.sources.map(d=>'<section class="ws-source"><h3>'+esc(d.title)+'</h3>'+(d.kind==='text'?rowsFor(p,d.segmentIds).map(s=>seg(p,s,t)).join(''):sourceTable(p,d,t))+'</section>').join('');if(p.paragraphs)return p.paragraphs.map((d,i)=>'<section class="ws-source"><h3>第'+(i+1)+'段落</h3>'+rowsFor(p,d.segmentIds).map(s=>seg(p,s,t)).join('')+'</section>').join('');return p.segments.map(s=>seg(p,s,t)).join('');}
function lines(n){return '<div class="ws-lines" aria-label="記述欄">'+Array.from({length:n},()=>'<div class="ws-line"></div>').join('')+'</div>';}

function paperFlow(p,t){const labels=p.grade<=2?['といを よむ','てがかりに せん','こたえと わけ']:['問いを読む','本文・資料に根拠線','答えと理由を書く'];return '<div class="paper-flow" aria-label="学習の手順">'+labels.map((label,i)=>'<div class="paper-flow-step"><b>'+(i+1)+'</b><span>'+t(label)+'</span></div>').join('')+'</div>';}
function outlineFields(q,t){return '<div class="ws-outline"><h4>書く前の構成メモ（任意）</h4><div class="ws-thinking">'+q.outlinePrompts.map((x,i)=>'<div class="ws-thinking-box"><div><span class="paper-num">'+(i+1)+'</span> <strong>'+t(x)+'</strong></div><p class="ws-thinking-num">根拠番号：＿＿＿＿</p>'+lines(1)+'</div>').join('')+'</div></div>';}

function question(p,q,t){const n=p.questions.indexOf(q)+1,writing=q.mode==='writing';return '<section class="ws-question" data-question-id="'+esc(code(q))+'"><h3>問'+n+' <small>'+esc(q.skill)+'</small></h3><p class="ws-prompt">'+t(q.prompt)+'</p>'+(writing?'':'<ol class="ws-options">'+q.options.map(o=>'<li>'+t(o)+'</li>').join('')+'</ol><p>答え：＿＿＿＿</p>')+'<div class="ws-proof-field"><span class="paper-num" aria-hidden="true">根</span><strong>根拠の番号：</strong>＿＿＿＿＿＿＿＿</div>'+(q.outlinePrompts?outlineFields(q,t):'')+'<p>'+(writing?'記述':'理由・自分の考え')+(q.rubric?'（'+q.rubric.min+'〜'+q.rubric.max+'字目安）':'')+'：</p>'+lines(q.rubric?Math.max(4,Math.ceil(q.rubric.max/25)):3)+'</section>';}
function answer(p,q,t){const n=p.questions.indexOf(q)+1,correct=q.mode==='objective'?'正答：'+(q.correct+1)+'　'+t(q.options[q.correct]):q.mode==='writing'?'記述：自己確認（自動採点なし）':'考え方の例：複数の解釈を認める';return '<section class="ws-answer" data-question-id="'+esc(code(q))+'"><h3>問'+n+' <small>'+esc(code(q))+'</small></h3><p class="ws-correct">'+correct+'</p><p>'+t(q.explanation)+'</p><h4>根拠線の例（まとまり単位）</h4>'+evidenceGroups(q).map(gr=>'<div class="ws-evidence-group">'+(gr.label?'<p><strong>'+t(gr.label)+'</strong></p>':'')+(gr.sets.length?gr.sets.map((set,i)=>'<div class="ws-evidence-set"><p class="ws-evidence-label">根拠例 '+(i+1)+'：'+set.map(id=>evidenceNumber(p,id)).join('・')+'番</p>'+rowsFor(p,set).map(s=>'<p class="ws-segment"><span class="ws-no">'+evidenceNumber(p,s.id)+'</span> <u class="ws-evidence">'+t(s.text)+'</u></p>').join('')+'</div>').join(''):'<p>本文とのつながりを自分の言葉で確かめる。</p>')+'</div>').join('')+(q.mode==='writing'?'':'<h4>選択肢を比べる</h4><ol class="ws-options">'+q.options.map((o,i)=>'<li>'+t(o)+' — '+t(q.reasons[i])+'</li>').join('')+'</ol>')+(q.vocab?'<h4>ことばのカード</h4><p><strong>'+esc(q.vocab.term)+'（'+esc(q.vocab.reading)+'）</strong>：'+esc(q.vocab.meaning)+'</p><p>本文の手がかり：'+esc(q.vocab.clue)+'</p><p>別の例文：'+esc(q.vocab.example)+'</p>':'')+(q.trap&&g.ChoiceLab?.byId[q.trap.type]?'<p><strong>誤答の着目点：</strong>'+esc(g.ChoiceLab.byId[q.trap.type].name)+'。 '+t(q.reasons[q.trap.target])+'</p>':'')+(q.rubric?'<h4>記述例（表現は一例）</h4><p>'+t(q.rubric.sample)+'</p><h4>自分で確かめる観点</h4><ul class="ws-checks">'+q.rubric.criteria.map(c=>'<li>□ '+t(c)+'</li>').join('')+'</ul>':'')+'</section>';}

/* Visual explanations: canonical paragraph summaries and source-derived calculations.
   Only call from completed final-question results or answer sheets including that question.
   Numeric scenarios mirror the authored fictional exercise, not real-world advice. */
const storyFocus={
 'S13-T75':['遥：しおりが見当たらず困惑する','色の共通点から推測し、間違いに気づく','連絡ノートから二つの手がかりを得る','記録と発見を結び付ける','根拠と引き継ぎの大切さを考える'],
 'S13-T76':['理央：灯台の移動を確かめたい','二人の証言と時刻の出所を考える','証言が確かめられる範囲を分ける','メモ・先生の説明・実物を照合する','人を疑うのでなく根拠を確認する'],
 'S13-T74':["美咲：自分で作った模型を完成させたい","美咲：蓮の椅子が邪魔に思える","美咲：椅子にも別の意味があると気づき始める","美咲：自分の提案が受け入れられず戸惑う","美咲：蓮が示したかった経験を知る","美咲：模型の正確さと人の経験の両方を伝えたい","美咲：違う見方があることを受け入れる","美咲：完成を終わりとせず、新しい話につなげる"],
 'S13-T30':['紗季：認められる絵を描きたい','人と比べ、描く楽しさが薄れる','祖母との思い出と光が重なる','自分の伝えたいことを形にする','賞だけではなく自分の思いを大切にする'],
 'S13-T55':['遥：止まった時計に落ち着かなさを感じる','写真の言葉から新しい疑問が生まれる','人が同じ時間を過ごす目印だったと気づく','残したい気持ちと安全・実用の両方を考える','由来と確認できた範囲を伝える案にする','置き去りの物から、新しい話のきっかけへ'],
 'S13-T62':['真帆：空白を早く埋めたい','印を消したくない・食い違いが気になる','時期を確かめる視点に気づく','確認済みと未確認を分けて示す','空白は次に調べる場所。調査が楽しみになる'],
 'S13-T68':['千夏：最後の音をそろえたい','ずれが気になり、律の言葉を非難のように受け取る','律の印と悠の困りごとを知り、自分の見方を振り返る','三人の数え方と目印を確かめる','同じ言葉を捉え直し、仲間の音や動きに耳を傾ける','拍手と仲間の言葉を喜び、次の曲でも一緒に工夫したい'],
 'S13-T69':['直樹：別れを告げる凪の声に戸惑い、距離を置く','白いページや笑顔から凪の気持ちを推測する','薄い点と白いページが共同制作の手がかりだったと知る','凪の不安も知り、別々の場所から絵を描く','見え方の違いを残したい。別れのさびしさも残る','違う景色を伝え合うことに価値を感じ、次のページへ'],
 'S13-T70':['玲：絵の美しさを優先する','裏の紙や結の言葉を理解できない','修理跡と参加した人の経験を知る','残すことも替えることも、使う人の価値も考える','外からの見た目と光を捉え直す','新しい絵・記録・結の灯籠にも意味を感じる','美しさも大切にしながら、次の人に伝えたいと思う'],
 'S13-T71':['紗良：見栄えのする展示を完成させたい','航平のノートへのこだわりが分からず、急いで仕上げたい','同じ出来事にも異なる経験があると知る','写真だけでは分からないことに気づき、説明を書き直す','来館者の声を受け入れ、記録の公開範囲にも配慮する','余白から会話が生まれ、次の問いが浮かぶ','白いページを急いで埋めず、母の言葉を待つ']
};
const clockMinutes=s=>{const m=String(s).match(/^(\d{1,2})(?::(\d{2})|時)$/);return m?Number(m[1])*60+Number(m[2]||0):NaN;};
const clockText=n=>Math.floor(n/60)+':'+String(n%60).padStart(2,'0');
const mark=ok=>ok?'○ 条件内':'× 条件外';
const signed=n=>n>0?'+'+n:String(n);
function visualModel(p){
 if(!p||!Array.isArray(p.questions))return null;
 if(p.paragraphs?.length){
  const focus=storyFocus[p.id]||[];
  return {kind:p.genre==='物語'?'story':'structure',title:p.genre==='物語'?'人物の心情・見方の変化':'文章の組み立てを図で確かめる',note:'本文に基づく整理例です。数字は根拠となるまとまりの番号。気持ちやまとめ方を一つに決めるものではありません。',nodes:p.paragraphs.map((par,i)=>({id:par.id,role:par.role,summary:par.summary,focus:focus[i]||'',ids:par.segmentIds.slice()}))};
 }
 if(p.pairedTexts&&p.viewpoints)return {kind:'viewpoints',title:'二人の筆者の考えを比べる',...p.viewpoints,note:'本文に基づく整理の一例です。筆者の考えの違いと、根拠から分かる共通点を確かめましょう。'};
 if(p.course!=='aptitude'&&!p.finalCase)return null;
 const d=p.sources?.find(x=>x.kind==='table'||x.kind==='bar');if(!d||!Array.isArray(d.rows))return null;
 const rows=d.rows,ids=d.segmentIds,build=(title,columns,values,note)=>({kind:'comparison',title,columns,rows:values.map((cells,i)=>({id:ids[i],cells})),note});
 switch(p.id){
 case 'S13-T77':return build('入場回数と初回人数を区別する',['時間帯','入場回数','再入場回数','初回人数'],rows.map(r=>[r[0],r[1]+' 回',r[2]+' 回',(r[1]-r[2])+' 人']),'入場回数−再入場回数＝初回人数。合計72回、再入場12回、初回60人。再入場した実人数・同時にいた人数・案内板の効果は断定できない。');
 case 'S13-T32':return build('必要な量と不足分を比べる',['曜日','雨水量','水道水の不足分'],rows.map(r=>[r[0],r[1]+' L',Math.max(0,60-r[1])+' L']), '必要量60 L。各日の記録から翌朝まで量が変わらないと仮定。60−雨水量（不足しない場合は0）。実際の使用量は別に記録する。');
 case 'S13-T33':return build('人数の変化を比べる',['学年','月曜 → 木曜','増減'],rows.map(r=>[r[0],r[1]+' → '+r[2]+' 人',signed(r[2]-r[1])+' 人']), '変化＝木曜日−月曜日。延べ入室者数であり貸出冊数ではない。二日間だけでは紹介カードの効果を断定できない。');
 case 'S13-T34':return build('三つの条件を一つずつ照合',['会場','90席以上','12,000円以内','10時まで'],rows.map(r=>[r[0],r[1]+'席 '+mark(r[1]>=90),r[2]+'円 '+mark(r[2]<=12000),r[3]+' '+mark(clockMinutes(r[3])<=600)]),'三条件すべてを満たす候補を選ぶ。値は資料B、条件は資料A。○・×は色ではなく文字で区別する。');
 case 'S13-T58':return build('温度差と比較条件を分ける',['実験','最初 → 15分後','温度差','最初の温度'],rows.map(r=>[r[0],r[2]+' → '+r[3]+' ℃',(r[2]-r[3])+' ℃',r[2]===60?'○ 60℃':'× 65℃']), '温度差＝最初−15分後。最初が60℃のA・B・Cを公平に比較する。Dは最初の水温が異なる。この1回の架空記録だけで一般化しない。');
 case 'S13-T59':return build('受付時刻と予算を照合',['便','停留所 → 受付','9:30まで','450円以内'],rows.map(r=>[r[0],r[2]+' → '+clockText(clockMinutes(r[2])+10),mark(clockMinutes(r[2])+10<=570),r[3]+'円 '+mark(r[3]<=450)]),'停留所到着＋徒歩10分。各便の出発は8:35以降。Bは9:30ちょうどで余裕がない。実際の見学では大人が運行等を確認する。');
 case 'S13-T60':return build('袋単位の購入計算（30人・35人）',['店','30人：色紙/封筒','30人：費用','35人：色紙/封筒','35人：費用'],rows.map(r=>{const a=Math.ceil(60/r[1]),b=Math.ceil(30/r[3]),c=Math.ceil(70/r[1]),e=Math.ceil(35/r[3]);return [r[0],a+' / '+b+'袋',(a*r[2]+b*r[4])+'円',c+' / '+e+'袋',(c*r[2]+e*r[4])+'円'];}),'色紙は人数×2枚、封筒は人数×1枚。必要数を袋の枚数で割り、端数は切り上げ。30人時は850円、35人時は1000円の条件で比較。余りも確認しよう。');
 case 'S13-T61':return build('席数・台数・電力量を比べる',['種類','必要台数','4台以内','2時間の電力量'],rows.map(r=>{const n=Math.ceil(12/r[2]);return [r[0],n+'台',mark(n<=4),(r[1]*n*2)+' Wh'];}),'12席を1台の担当席数で割り、端数は切り上げ。電力量＝1台のW×台数×2時間。実際の明るさ・安全性を判断する資料ではない。');
 case 'S13-T63':return build('本の数が変わったときも条件を照合',['方法','84冊（7箱）','108冊（9箱）','2,000円以内','14〜15時'],rows.map(r=>[r[0],r[1]+'箱 '+mark(r[1]>=7),mark(r[1]>=9),r[2]+'円 '+mark(r[2]<=2000),r[3]+' '+mark(clockMinutes(r[3])>=840&&clockMinutes(r[3])<=900)]),'84÷12＝7箱、108÷12＝9箱。1回まで。84冊はBのみ、108冊は全条件を満たす方法なし。受取時刻等の見直しは大人と相談する。');
 default:return null;
 }
}
function visualExplanation(p,opts={}){
 const m=visualModel(p);if(!m)return '';
 const t=opts.text||esc,number=id=>evidenceNumber(p,id);

 if(m.kind==='viewpoints'){
  const cell=x=>'<p>'+t(x.text)+'</p><small>根拠 '+x.ids.map(number).join('・')+'番</small>';
  return '<div class="reading-visual" data-visual-kind="viewpoints"><p class="rv-intro">'+esc(m.title)+'（整理例）</p><div class="rv-viewpoints"><div class="rv-vhead"><strong>文章A</strong><strong>文章B</strong></div>'+m.rows.map(r=>'<div class="rv-vrow"><h4>'+t(r.label)+'</h4><div class="rv-vcells"><div>'+cell(r.a)+'</div><div>'+cell(r.b)+'</div></div></div>').join('')+'</div><div class="rv-synthesis"><div><strong>共通点</strong>'+cell(m.common)+'</div><div><strong>相違点</strong>'+cell(m.difference)+'</div></div><p class="rv-note">'+esc(m.note)+'</p>'+(opts.jump?'<div class="rail">'+opts.jump('d1')+opts.jump('d2')+'</div>':'')+'</div>';
 }

 if(m.nodes){return '<div class="reading-visual" data-visual-kind="'+m.kind+'"><p class="rv-intro">'+esc(m.title)+'（整理例）</p><ol class="rv-flow">'+m.nodes.map((n,i)=>'<li class="rv-node"><span class="rv-index">'+(i+1)+'</span><div class="rv-node-body"><div class="rv-label"><strong>'+t(n.role)+'</strong><span>根拠 '+n.ids.map(number).join('・')+'番</span></div>'+(n.focus?'<p class="rv-focus">'+t(n.focus)+'</p>':'')+'<p>'+t(n.summary)+'</p>'+(opts.jump?opts.jump(n.id):'')+'</div></li>').join('')+'</ol><p class="rv-note">'+esc(m.note)+'</p></div>';}
 return '<div class="reading-visual" data-visual-kind="comparison"><p class="rv-intro">'+esc(m.title)+'</p><div class="rv-table-wrap" tabindex="0" role="region" aria-label="'+esc(m.title)+'"><table class="rv-table"><caption>資料Bの数値から計算した整理例（架空）</caption><thead><tr><th scope="col">根拠</th>'+m.columns.map(c=>'<th scope="col">'+esc(c)+'</th>').join('')+'</tr></thead><tbody>'+m.rows.map(r=>'<tr><th scope="row">'+number(r.id)+'番</th>'+r.cells.map(c=>'<td>'+esc(c)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div><p class="rv-note">'+esc(m.note)+'</p>'+(opts.jump?opts.jump('d2'):'')+'</div>';
}

function render(p,{kind='problem',qid=null,ruby=true}={}){const qs=questionSelection(p,qid);if(!qs.length||!['problem','answer'].includes(kind))return '';const t=textRenderer(p,ruby),isAnswer=kind==='answer';return '<article class="ws-paper" data-sheet-kind="'+kind+'"><div class="ws-brand">まなびたね　読解探偵団　／　'+(isAnswer?'解答・解説':'問題用紙')+'</div><h1>'+t(p.title)+'</h1><p class="ws-meta">小'+p.grade+'・'+esc(p.genre)+'　教材ID：'+esc(p.id)+'　'+(p.id===sample.id?'学習パック無料見本・試作':'確認版・教材IDで復習')+'</p>'+(isAnswer?'<p>下線は根拠の例です。複数の根拠候補は別々の例として読んでください。記述の表現は一例です。</p>':(p.grade<=2?'<p>文を よんで、こたえの てがかりに なる ところに せんを ひこう。わけも はなしてみよう。</p>':'<p>本文や資料を読み、答えの根拠になるところに線を引こう。資料の表は行番号も手がかりにしよう。</p>')+'<p class="ws-name">名前：＿＿＿＿＿＿＿＿　日付：＿＿月＿＿日（紙の記入欄・任意）</p>'+paperFlow(p,t)+'<h2>本文・資料</h2>'+passage(p,t)+'<h2>問題</h2>')+qs.map(q=>isAnswer?answer(p,q,t):question(p,q,t)).join('')+(isAnswer&&qs.some(q=>q.id===p.questions.at(-1).id)&&visualModel(p)?'<section class="ws-outline-map"><h2>'+(p.paragraphs?'段落構成の整理例':'資料・条件の整理例')+'</h2>'+visualExplanation(p,{text:t})+'</section>':'')+'<p class="ws-footer">'+esc(p.source||'独自制作')+'。第三者レビュー前の確認版。<br>アプリで復習：教材ID '+esc(p.id)+'（印刷画面から対応問題へ戻れます。公開URL未確定のためQRは未掲載）</p></article>';}
function sampleGuide(){return '<article class="ws-paper"><div class="ws-brand">まなびたね 学習パックシリーズ　／　無料見本・試作</div><h1>保護者・先生向け　使い方と支援のヒント</h1><p>この見本は、アプリの無料問題をそのまま増やすのではなく、別の資料を使って読み方を転移させるための独自教材です。</p><h2>家庭学習の流れ</h2><ol><li>本文・表・会話に線を引き、数字を取り出す。</li><li>記録から分かることと、まだ分からないことを分ける。</li><li>模範解答を読んで、根拠・限界・次の調査の3観点を確かめる。</li><li>アプリの対応問題を解き直す。</li></ol><h2>つまずき別の声かけ</h2><p><strong>数字が取り出せない：</strong>「変更前と後の行を指で追おう」。<br><strong>原因を決めつける：</strong>「同じ日に比べたのかな。分からないことは？」<br><strong>記述が短い：</strong>「数字→言えること→まだ言えないこと→次に調べること」の順に話してから書く。</p><h2>アプリ対応表</h2><table class="ws-table"><thead><tr><th>練習したいこと</th><th>対応問題ID</th></tr></thead><tbody><tr><td>原因と結果</td><td>S13-T24-Q1</td></tr><tr><td>原因を断定しない</td><td>S13-T31-Q3</td></tr><tr><td>調査条件を比較する</td><td>S13-T37-Q2</td></tr></tbody></table><p>紙だけでも取り組めます。児童の個人情報や学習記録を外部送信しません。価格・販売・利用許諾は未確定。第三者確認前の試作品です。</p></article>';}
const api={sample,groups,catalog,courseOf,groupName,questionSelection,evidenceGroups,render,sampleGuide,visualModel,visualExplanation};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.PrintStudio=api;
})(globalThis);
