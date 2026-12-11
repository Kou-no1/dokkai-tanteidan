/* Original scene reading: visible facts, supported inferences, and limits. */
(function(g){'use strict';
const scene={id:'SC01',title:'あめの ひの がっこう',asset:'scene-rain.png',width:1536,height:1024,description:['あめが ふっています。じめんに みずたまりが あります。','えの ひだりの 子は、かさを さして あるいています。','えの みぎの 子は、がっこうの げんかんの やねの したに たっています。','ふたりとも、かばんを せおっています。'],questions:[
{id:'SC01-Q1',kind:'fact',prompt:'えを みて、たしかに わかることは どれ？',options:['ふたりとも かさを さしている。','ひだりの 子は かさを さしている。','みぎの 子は そとを はしっている。'],correct:1,evidence:[1],explain:'かさを さして あるいている 子が えの ひだりに いるね。みぎの 子は やねの したに たっているよ。',reason:'えの どこに かさが あるか、ゆびで さして つたえよう。'},
{id:'SC01-Q2',kind:'fact',prompt:'あめが ふっていると わかる てがかりは どれ？',options:['ふたりの かばん','がっこうの まど','あめの すじと みずたまり'],correct:2,evidence:[0],explain:'えには あめの すじが あり、じめんには みずたまりが あるね。えの ものを てがかりに できるよ。',reason:'あめの すじや みずたまりを さがしてみよう。'},
{id:'SC01-Q3',kind:'limit',prompt:'みぎの 子は、なぜ やねの したに いるのかな？',options:['えだけでは、りゆうを ひとつに きめられない。','かさを わすれたからだと きまっている。','ともだちを まっているからだと きまっている。'],correct:0,evidence:[2],explain:'やねの したに いることは わかるけれど、りゆうは えだけでは きめられないね。かさを わすれたのか、だれかを まっているのか、ほかの りゆうかもしれない。',reason:'どんなことを きけば、りゆうが わかるかな？'}
],home:'おうちの 人と えや しゃしんを みて、「みて わかること」と「きいてみたいこと」を ひとつずつ はなそう。'};
const tasks=[scene];
const assetManifest={SC01:{original:'scene-rain.png',bytes:3259540,base64Length:4346056,sha256:'a839cc72cacbcd00a9e4627c20e3dbecd3f13c747ed52cb84026e4f29d784809',parts:["scene-rain-part-01.js","scene-rain-part-02.js","scene-rain-part-03.js","scene-rain-part-04.js","scene-rain-part-05.js","scene-rain-part-06.js","scene-rain-part-07.js","scene-rain-part-08.js","scene-rain-part-09.js","scene-rain-part-10.js","scene-rain-part-11.js"]}};
const regions={'SC01-Q1':{x:8,y:23,w:33,h:69,label:'かさを さして あるく 子'},'SC01-Q2':{x:4,y:74,w:40,h:24,label:'みずたまりの てがかり'},'SC01-Q3':{x:76,y:30,w:15,h:48,label:'やねの したに たつ 子'}};
function evidenceRegion(id){return regions[id]||null;}
function decodePart(source,index,total=11){const prefix='/* SC01 original PNG data, part '+(index+1)+'/'+total+' */\n(globalThis.SceneImageParts??=[])['+index+']=';if(typeof source!=='string'||!source.startsWith(prefix)||!source.endsWith(';\n'))throw Error('Invalid scene part '+index);const data=JSON.parse(source.slice(prefix.length,-2));if(typeof data!=='string'||!/^[A-Za-z0-9+/]+={0,2}$/.test(data)||data.length!==(index===10?346056:400000))throw Error('Invalid scene bytes '+index);return data;}
async function loadBase64(id,fetcher){const m=assetManifest[id];if(!m||typeof fetcher!=='function')throw Error('Scene image unavailable');const data=(await Promise.all(m.parts.map(async(path,i)=>{const r=await fetcher(path);if(!r.ok)throw Error('Image part unavailable '+path);return decodePart(await r.text(),i,m.parts.length);}))).join('');if(data.length!==m.base64Length||!data.startsWith('iVBORw0KGgo'))throw Error('Incomplete PNG');return data;}
/* Bounded parallel decode, with no full concatenated Base64 intermediate. */
async function loadBytes(id,fetcher,decode=g.atob,subtle=g.crypto?.subtle){
 const m=assetManifest[id],s=find(id);if(!m||!s||typeof fetcher!=='function'||typeof decode!=='function')throw Error('Scene image unavailable');
 const bytes=new Uint8Array(m.bytes);let next=0;
 async function worker(){while(next<m.parts.length){const i=next++,r=await fetcher(m.parts[i]);if(!r.ok)throw Error('Image part unavailable '+m.parts[i]);const part=decode(decodePart(await r.text(),i,m.parts.length)),offset=i*300000,expected=Math.min(300000,m.bytes-offset);if(part.length!==expected)throw Error('Image part size mismatch');for(let j=0;j<part.length;j++)bytes[offset+j]=part.charCodeAt(j);}}
 await Promise.all(Array.from({length:Math.min(3,m.parts.length)},worker));
 const signature=[137,80,78,71,13,10,26,10],view=new DataView(bytes.buffer);if(!signature.every((v,i)=>bytes[i]===v)||view.getUint32(12)!==0x49484452||view.getUint32(16)!==s.width||view.getUint32(20)!==s.height)throw Error('Invalid PNG dimensions or header');
 if(subtle){const hash=Array.from(new Uint8Array(await subtle.digest('SHA-256',bytes)),v=>v.toString(16).padStart(2,'0')).join('');if(hash!==m.sha256)throw Error('Scene image integrity mismatch');}
 return bytes;
}
const imageCache=new Map();
function loadImage(id){if(imageCache.has(id))return imageCache.get(id);const controller=typeof g.AbortController==='function'?new g.AbortController():null;let timer;const loading=loadBytes(id,p=>g.fetch(p,controller?{signal:controller.signal}:{}));const timeout=new Promise((_,reject)=>{timer=g.setTimeout(()=>{controller?.abort();reject(Error('Scene image load timeout'));},15000);});const task=Promise.race([loading,timeout]).then(bytes=>g.URL.createObjectURL(new g.Blob([bytes],{type:'image/png'}))).catch(e=>{controller?.abort();imageCache.delete(id);throw e;}).finally(()=>g.clearTimeout(timer));imageCache.set(id,task);return task;}
function discardImage(id,url){if(!imageCache.has(id)||!url)return;imageCache.delete(id);g.URL.revokeObjectURL(url);}
function find(id){return tasks.find(x=>x.id===id)||null;}
function evaluate(q,picked){if(!q||!Number.isInteger(picked)||picked<0||picked>=q.options.length)return null;return {answer:picked===q.correct,kind:q.kind};}
function sourceText(s){return s.description.map((t,i)=>(i+1)+'。'+t).join(' ');}
const api={schemaVersion:1,tasks,find,evaluate,sourceText,assetManifest,evidenceRegion,decodePart,loadBase64,loadBytes,loadImage,discardImage};if(typeof module==='object'&&module.exports)module.exports=api;g.SceneLab=api;
})(globalThis);
