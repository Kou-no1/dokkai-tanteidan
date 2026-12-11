/* Original scene reading: visible facts, supported inferences, and limits. */
(function(g){'use strict';
const scene={id:'SC01',title:'あめの ひの がっこう',asset:'scene-rain.png',width:1536,height:1024,description:['あめが ふっています。じめんに みずたまりが あります。','えの ひだりの 子は、かさを さして あるいています。','えの みぎの 子は、がっこうの げんかんの やねの したに たっています。','ふたりとも、かばんを せおっています。'],questions:[
{id:'SC01-Q1',kind:'fact',prompt:'えを みて、たしかに わかることは どれ？',options:['ふたりとも かさを さしている。','ひだりの 子は かさを さしている。','みぎの 子は そとを はしっている。'],correct:1,evidence:[1],explain:'かさを さして あるいている 子が えの ひだりに いるね。みぎの 子は やねの したに たっているよ。',reason:'えの どこに かさが あるか、ゆびで さして つたえよう。'},
{id:'SC01-Q2',kind:'fact',prompt:'あめが ふっていると わかる てがかりは どれ？',options:['ふたりの かばん','がっこうの まど','あめの すじと みずたまり'],correct:2,evidence:[0],explain:'えには あめの すじが あり、じめんには みずたまりが あるね。えの ものを てがかりに できるよ。',reason:'あめの すじや みずたまりを さがしてみよう。'},
{id:'SC01-Q3',kind:'limit',prompt:'みぎの 子は、なぜ やねの したに いるのかな？',options:['えだけでは、りゆうを ひとつに きめられない。','かさを わすれたからだと きまっている。','ともだちを まっているからだと きまっている。'],correct:0,evidence:[2],explain:'やねの したに いることは わかるけれど、りゆうは えだけでは きめられないね。かさを わすれたのか、だれかを まっているのか、ほかの りゆうかもしれない。',reason:'どんなことを きけば、りゆうが わかるかな？'}
],home:'おうちの 人と えや しゃしんを みて、「みて わかること」と「きいてみたいこと」を ひとつずつ はなそう。'};
const tasks=[scene];
function find(id){return tasks.find(x=>x.id===id)||null;}
function evaluate(q,picked){if(!q||!Number.isInteger(picked)||picked<0||picked>=q.options.length)return null;return {answer:picked===q.correct,kind:q.kind};}
function sourceText(s){return s.description.map((t,i)=>(i+1)+'。'+t).join(' ');}
const api={schemaVersion:1,tasks,find,evaluate,sourceText};if(typeof module==='object'&&module.exports)module.exports=api;g.SceneLab=api;
})(globalThis);
