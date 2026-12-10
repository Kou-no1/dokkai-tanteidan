/* R08 feature classification and description. */
(function(g){
'use strict';
/* Exact geometric attribute diagrams. No externally sourced imagery, color-only clues, or stored child data. */
const attributes={
 shape:{label:'かたち',values:['circle','triangle','square','diamond'],names:{circle:'まる',triangle:'さんかく',square:'しかく',diamond:'ひしがた'}},
 size:{label:'おおきさ',values:['small','large'],names:{small:'ちいさい',large:'おおきい'}},
 fill:{label:'もよう',values:['outline','solid'],names:{outline:'ぬっていない',solid:'ぬってある'}}
};
const keyLabel=k=>attributes[k]?.label||'';
const label=(k,v)=>attributes[k]?.names[v]||'';
const validSeed=n=>Number.isSafeInteger(n)&&n>=0&&n<=1000000000;
function rng(seed){let x=(seed+7919)>>>0;return n=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return (x>>>8)%n;};}
function generate(seed,mode='classify'){
 if(!validSeed(seed)||!['classify','describe'].includes(mode))throw new RangeError('invalid task');
 const next=rng(seed),shapes=attributes.shape.values,a=next(shapes.length),b=(a+1+next(shapes.length-1))%shapes.length,ss=[shapes[a],shapes[b]],advanced=mode==='describe'&&seed%2===1;
 const keys=advanced?['shape','size','fill']:['shape','size'];
 const values={shape:ss,size:attributes.size.values.slice(),fill:advanced?attributes.fill.values.slice():['outline']};
 let cards=[];for(const shape of values.shape)for(const size of values.size)for(const fill of values.fill)cards.push({shape,size,fill});
 for(let i=cards.length-1;i>0;i--){const j=next(i+1);[cards[i],cards[j]]=[cards[j],cards[i]];}
 cards=cards.map((c,i)=>({...c,id:String.fromCharCode(65+i)}));
 const target=mode==='describe'?cards[next(cards.length)].id:null;
 const rounds=mode==='classify'?(seed%2?['size','shape']:['shape','size']):[];
 return {id:'FL-'+(mode==='classify'?'C':'D')+'-'+seed,seed,mode,advanced,primary:mode==='classify'?'R02':'L08',secondary:mode==='classify'?['R03','L04','L05']:['L04','R02','R08'],level:advanced?'L4':'L2',keys,values,cards,target,rounds};
}
function getCard(q,id){return q?.cards.find(c=>c.id===id)||null;}
function description(q,c){if(!q||!c)return '';return q.keys.map(k=>keyLabel(k)+'：'+label(k,c[k])).join('、');}
function classify(q,round,assign){
 if(!q||q.mode!=='classify'||!Number.isInteger(round)||round<0||round>=q.rounds.length||!assign||Array.isArray(assign)||typeof assign!=='object')return null;
 const key=q.rounds[round],allowed=q.values[key],entries=Object.entries(assign);
 if(entries.length!==q.cards.length||entries.some(([id,v])=>!getCard(q,id)||!allowed.includes(v)))return null;
 const rows=q.cards.map(c=>({id:c.id,correct:assign[c.id]===c[key],expected:c[key],selected:assign[c.id]}));
 return {key,rows,all:rows.every(x=>x.correct)};
}
function setClue(q,clues,key,value){
 if(!q||q.mode!=='describe'||!q.keys.includes(key)||!q.values[key].includes(value)||!clues||Array.isArray(clues)||typeof clues!=='object')return null;
 const copy={...clues};if(copy[key]===value)delete copy[key];else copy[key]=value;return copy;
}
function evaluate(q,clues){
 if(!q||q.mode!=='describe'||!clues||Array.isArray(clues)||typeof clues!=='object')return null;
 const entries=Object.entries(clues);if(entries.some(([k,v])=>!q.keys.includes(k)||!q.values[k].includes(v)))return null;
 const matches=q.cards.filter(c=>entries.every(([k,v])=>c[k]===v)).map(c=>c.id);
 return {matches,targetIncluded:matches.includes(q.target),unique:matches.length===1&&matches[0]===q.target,complete:entries.length===q.keys.length};
}
function example(q){const c=getCard(q,q.target);return c?description(q,c)+'。':null;}
function symbol(c){if(!c||!attributes.shape.values.includes(c.shape)||!attributes.size.values.includes(c.size)||!attributes.fill.values.includes(c.fill))return '';
 const shape={circle:'<circle cx="0" cy="0" r="30"/>',triangle:'<path d="M0 -33 33 28 -33 28Z"/>',square:'<rect x="-29" y="-29" width="58" height="58" rx="1"/>',diamond:'<path d="M0 -34 34 0 0 34 -34 0Z"/>'}[c.shape];
 const scale=c.size==='large'?1:.57;
 return '<svg class="fl-symbol" viewBox="0 0 88 80" width="88" height="80" aria-hidden="true" focusable="false"><g transform="translate(44 40) scale('+scale+')" fill="'+(c.fill==='solid'?'#283d4b':'#fff')+'" stroke="#283d4b" stroke-width="3.2" stroke-linejoin="round" vector-effect="non-scaling-stroke">'+shape+'</g></svg>';
}
const api={schemaVersion:1,attributes,keyLabel,label,validSeed,generate,getCard,description,classify,setClue,evaluate,example,symbol};if(typeof module==='object'&&module.exports)module.exports=api;g.FeatureLab=api;
})(globalThis);
