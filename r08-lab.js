/* Original activities; ability links: internal research master v0.2, provisional. */
(function(g){
'use strict';
const listening=[
 {id:'R08-L01',primary:'L06',secondary:['M03'],level:'L2',story:'みおは、きょうしつで、あおい ほんを よみました。',prompt:'だれが ほんを よんだ？',options:['みお','そら','せんせい'],correct:0,reason:'「みおは」と いっていたね。',skill:'行動',home:'おうちの人に、だれが なにを したか おはなししてもらおう。'},
 {id:'R08-L02',primary:'L05',secondary:['L06','M03'],level:'L2',story:'ゆうは、てを あらってから、みずを のみました。',prompt:'さきに なにを した？',options:['みずを のんだ','てを あらった','ほんを よんだ'],correct:1,reason:'「てを あらってから」が じゅんばんの てがかりだよ。',skill:'順序',home:'「はじめに」「つぎに」を つかって、ふたつの ことを つたえあおう。'},
 {id:'R08-L03',primary:'L06',secondary:['L04','M03'],level:'L2',story:'そらは、としょしつで えほんを かりました。そのあと、きょうしつに もどりました。',prompt:'えほんを かりた ばしょは？',options:['きょうしつ','こうてい','としょしつ'],correct:2,reason:'「としょしつで えほんを かりました」と いっていたね。',skill:'根拠',home:'おうちの なかで、どこで なにを したか おはなししよう。'},
 {id:'R08-L04',primary:'L06',secondary:['L07','M03'],level:'L2',story:'あめが ふってきました。なつは、ぬれないように かさを ひらきました。',prompt:'どうして かさを ひらいた？',options:['ぬれないように','かさを かうため','あそぶため'],correct:0,reason:'「ぬれないように」が りゆうの てがかりだよ。',skill:'理由',home:'「どうして？」と きき、りゆうを ことばで つたえよう。'},
 {id:'R08-L05',primary:'L05',secondary:['L06','M03'],level:'L3',story:'はるは、まず えんぴつを しまいました。つぎに、ノートを とじました。さいごに、いすを いれました。',prompt:'ふたつめに したことは？',options:['いすを いれた','ノートを とじた','えんぴつを しまった'],correct:1,reason:'「つぎに」の あとに いった ことが ふたつめだよ。',skill:'順序',home:'三つの うごきを じゅんばんに つたえて、いっしょに ためそう。'}
];
const colors=[['あか','#b91c1c'],['あお','#1756a9'],['みどり','#167547'],['むらさき','#7839a1']];
const shapes=[['まる','●'],['さんかく','▲'],['しかく','■'],['ほし','★']];
function generate(seed){
 if(!Number.isSafeInteger(seed)||seed<0||seed>1000000000)throw new RangeError('invalid seed');
 let x=(seed+1)>>>0;const next=n=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return (x>>>8)%n;};
 const sample=a=>{const i=next(a.length),j=(i+1+next(a.length-1))%a.length;return [a[i],a[j]];};
 const cs=sample(colors),ss=sample(shapes);let cards=[];
 for(const [color,hex] of cs)for(const [shape,symbol] of ss)cards.push({id:'c'+cards.length,color,hex,shape,symbol});
 for(let i=cards.length-1;i>0;i--){const j=next(i+1);[cards[i],cards[j]]=[cards[j],cards[i]];}
 const target=cards[next(4)],mode=['unique','multiple','ask'][seed%3],key=next(2)?'color':'shape',other=key==='color'?'shape':'color';
 const clue=k=>{const exclude=next(2)===1;const vals=k==='color'?cs:ss;return {key:k,op:exclude?'not':'is',value:exclude?vals.find(v=>v[0]!==target[k])[0]:target[k]};};
 const clues=[clue(key)];if(mode==='unique')clues.push(clue(other));
 const answer=cards.filter(c=>clues.every(k=>k.op==='is'?c[k.key]===k.value:c[k.key]!==k.value)).map(c=>c.id);
 return {id:'R08-C-'+seed,seed,primary:'R08',secondary:['R03','L05','L04'],level:mode==='unique'?'L4':'L2',mode,cards,clues,answer,ask:mode==='ask'?other:null,skill:'条件'};
}
const clueText=c=>`${c.value}${c.op==='not'?' ではない':' だよ'}`;
function evaluate(q,selected,ask=null){if(!Array.isArray(selected)||new Set(selected).size!==selected.length||selected.some(id=>!q.cards.some(c=>c.id===id)))return null;return {candidates:selected.length===q.answer.length&&q.answer.every(id=>selected.includes(id)),question:q.mode==='ask'?ask===q.ask:null};}
const api={schemaVersion:1,listening,generate,clueText,evaluate};
if(typeof module==='object'&&module.exports)module.exports=api;g.R08=api;
})(globalThis);
