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

/* Independent fictional captions for the same setting: the text, not the
   illustration, supplies new information. IDs and core questions stay stable. */
const bridgeTasks=[
 {id:'SB01',title:'まって いた わけ',sceneId:'SC01',lines:[
 {id:'l1',text:'あめの 日、ゆいは がっこうの げんかんで まって いました。'},
 {id:'l2',text:'ゆいは、かさを いえに わすれて しまいました。'},
 {id:'l3',text:'むかえに 来る おうちの 人を、やねの したで まって いました。'}],questions:[
 {id:'SB01-Q1',kind:'reason',prompt:'ゆいは、なぜ やねの したで まって いたの？',options:['かさを わすれ、おうちの 人の むかえを まつため。','そとで あそぶ じゅんびを するため。','ともだちと かさを くらべるため。'],correct:0,evidence:['l2','l3'],explain:'２ばんの 文は、かさを わすれたこと。３ばんの 文は、むかえを まって いること。ふたつを つなぐと、まって いた わけが わかるね。'},
 {id:'SB01-Q2',kind:'limit',prompt:'ゆいの おうちの 人は、もう 来て いるの？',options:['もう 来て いると かいて ある。','まだ 来て いないと はっきり かいて ある。','まって いることは わかるが、そのあと 来たかは わからない。'],correct:2,evidence:['l3'],explain:'３ばんには、まって いたことだけが かいて あるね。そのあと どう なったかは、この 文では わからないよ。'}]},
 {id:'SB02',title:'ほっと した わけ',sceneId:'SC01',lines:[
 {id:'l1',text:'あめの 日、ゆいは げんかんで ともだちを まって いました。'},
 {id:'l2',text:'ともだちが 来ないので、ゆいは しんぱいに なりました。'},
 {id:'l3',text:'かさを さした ともだちが 来るのを 見つけて、ゆいは ほっと しました。'}],questions:[
 {id:'SB02-Q1',kind:'feeling',prompt:'ゆいの きもちは、どのように かわったの？',options:['ほっと した → しんぱいに なった。','しんぱいに なった → ほっと した。','ずっと しんぱいな ままだった。'],correct:1,evidence:['l2','l3'],explain:'２ばんで しんぱいに なり、３ばんで ともだちを 見つけて ほっと したね。きもちの まえと あとを くらべよう。'},
 {id:'SB02-Q2',kind:'reason',prompt:'ゆいが ほっと した いちばん ちょくせつの わけは？',options:['あめが やんだから。','かさを かって もらったから。','まって いた ともだちが 来るのを 見つけたから。'],correct:2,evidence:['l3'],explain:'３ばんに「ともだちが 来るのを 見つけて」と あるよ。えだけでなく、文の ことばが きもちの わけを おしえて くれるね。'}]},
 {id:'SB03',title:'あめが やんだ あと',sceneId:'SC01',lines:[
 {id:'l1',text:'はじめ、あめが ふって いたので、ゆいは やねの したに いました。'},
 {id:'l2',text:'しばらく すると、あめが やみました。'},
 {id:'l3',text:'そのあと、ゆいは みずたまりを よけて、いえへ むかいました。'}],questions:[
 {id:'SB03-Q1',kind:'sequence',prompt:'ゆいが いえへ むかう まえに、おきた ことは？',options:['あめが やんだ。','いえに ついた。','もう 一ど あめが ふった。'],correct:0,evidence:['l2','l3'],explain:'２ばんで あめが やみ、３ばんの「そのあと」で いえへ むかったことが わかるよ。じゅんばんの ことばが てがかりだね。'},
 {id:'SB03-Q2',kind:'limit',prompt:'ゆいが いえに ついたか、文から わかる？',options:['ついたと かいて ある。','いえへ むかったことは わかるが、ついたかは わからない。','いえへ むかわなかったと わかる。'],correct:1,evidence:['l3'],explain:'３ばんの「いえへ むかいました」は、いえへ 行く ところだね。ついたことまでは かいて いないよ。'}]}
];

const feelingTasks=[
{id:'HF01',title:'はじめての はっぴょう',band:'小1・2',lines:[
{id:'l1',text:'もうすぐ はっぴょうです。あきは「うまく いえるかな」と つぶやきました。'},
{id:'l2',text:'ともだちが「ゆっくりで いいよ」と いいました。'},
{id:'l3',text:'あきは さいごまで はなすことが できました。'},
{id:'l4',text:'あきは にっこり わらって「できた！」と いいました。'}],questions:[
{id:'HF01-Q1',kind:'feeling',prompt:'あきの きもちは、はじめと おわりで どう かわったと かんがえられる？',options:['うれしい → しんぱい','しんぱい → うれしい','ずっと しんぱい'],correct:1,evidence:['l1','l4'],explain:'「うまく いえるかな」と、「できた！」という ことばを くらべると、しんぱいから うれしさに かわったと よめるね。'},
{id:'HF01-Q2',kind:'limit',prompt:'あきが 次の はっぴょうも うまく できるか、文から わかる？',options:['かならず できる。','かならず しっぱいする。','こんかいは できたが、次は まだ わからない。'],correct:2,evidence:['l3'],explain:'３ばんは 今回の はっぴょうの できごとだね。次の ことまで きめつけないように しよう。'}]},
{id:'HF02',title:'貸してもらった色えんぴつ',band:'小3・4',lines:[
{id:'l1',text:'絵をかく時間、直人は使いたい青い色えんぴつが見つからず、手を止めた。'},
{id:'l2',text:'となりの春が「これ、使っていいよ」と、自分の青い色えんぴつを差し出した。'},
{id:'l3',text:'直人は顔を上げ、「ありがとう。助かったよ」と言って、絵の続きをかき始めた。'},
{id:'l4',text:'休み時間、直人は色えんぴつを返し、春に自分の絵を見せた。'}],questions:[
{id:'HF02-Q1',kind:'feeling',prompt:'直人の様子が変わったことを表す、最も適切な説明は？',options:['絵をかけず困っていたが、春の助けで安心した。','春の絵が気に入らず、かくのをやめた。','青を使うのがいやで、春に返した。'],correct:0,evidence:['l1','l2','l3'],explain:'手を止めた様子、春の申し出、「助かったよ」という言葉と再びかき始めた行動がつながる。困った状況から安心へ変わったと読み取れる。'},
{id:'HF02-Q2',kind:'limit',prompt:'春の気持ちについて、本文に照らして最も適切な考えは？',options:['直人を助けたくないと考えていた。','直人を助けようとした行動は分かるが、心の中のすべては分からない。','自分の絵をかくのが嫌になったと断定できる。'],correct:1,evidence:['l2'],explain:'春が貸すと申し出たことは書かれている。助けようとする行動は読めるが、それ以外の気持ちを断定する根拠はない。'}]},
{id:'HF03',title:'引き継いだノート',band:'小5・6',lines:[
{id:'l1',text:'図書委員長の遥は、下級生に仕事を引き継ぐ日、使い込んだノートを机の上に置いた。'},
{id:'l2',text:'「もう私が決めなくていいんだね」と笑ったが、ノートの角を何度もなでた。'},
{id:'l3',text:'下級生が「この記録を使って、もっと使いやすい図書室にしたいです」と話すと、遥はノートをそっと相手の前に押し出した。'},
{id:'l4',text:'「任せるね。困ったら聞いて」と言い、遥は椅子から立ち上がった。'}],questions:[
{id:'HF03-Q1',kind:'feeling',prompt:'遥の心情について、会話と行動の両方に合う読み取りはどれ？',options:['委員の仕事に全く関心がなくなり、早く帰りたいだけだ。','下級生の考えを否定し、自分で仕事を続けようと決めた。','役目が終わることへの思いも残りつつ、下級生に託そうとしている。'],correct:2,evidence:['l2','l3','l4'],explain:'ノートをなでる行動から役目への思いがうかがえ、相手に押し出す行動と「任せるね」が引き継ぐ意思を支える。一つの感情だけに決めつけない。'},
{id:'HF03-Q2',kind:'limit',prompt:'「遥は仕事を辞めるのが寂しかった」と言い切れるか。最も適切な説明は？',options:['ノートをなでた行動は根拠になりうるが、寂しさだけだったとは断定できない。','笑ったので、寂しさは絶対になかった。','下級生の発言から、遥が泣いたことが分かる。'],correct:0,evidence:['l2'],explain:'笑顔とノートをなでる行動には複数の読み方がありうる。本文で支えられる解釈と、断定できない部分を分けて説明しよう。'}]}
];

feelingTasks.push(
{id:'HF04',title:'ふたつの つみき',band:'小1・2',lines:[
{id:'l1',text:'れんの つみきの とうが くずれました。れんは「もう いやだ」と いいました。'},
{id:'l2',text:'まいが「いっしょに つくろう」と、つみきを ふたつ わたしました。'},
{id:'l3',text:'れんは つみきを うけとり、「こんどは おおきいのを したに しよう」と いいました。'},
{id:'l4',text:'ふたりは また つみきを かさねはじめました。'}],questions:[
{id:'HF04-Q1',kind:'feeling',prompt:'れんの きもちは、どう かわったと かんがえられる？',options:['やめたい きもちから、もう 一ど やってみようという きもちに なった。','さいしょから ずっと たのしかった。','まいと つくるのが いやに なった。'],correct:0,evidence:['l1','l3'],explain:'「もう いやだ」と「こんどは」という ことばを くらべると、もう 一ど ためそうと する きもちが よめるね。'},
{id:'HF04-Q2',kind:'reason',prompt:'れんが もう 一ど つくろうと する きっかけに なった ことは？',options:['とうが さいしょから できていた。','まいが いっしょに つくろうと つみきを わたした。','つみきが ぜんぶ なくなった。'],correct:1,evidence:['l2','l3'],explain:'まいの ことばと つみきを わたす こうどうの あと、れんは つくりかたを かんがえはじめたね。'}]},
{id:'HF05',title:'窓の外の空',band:'小3・4',lines:[
{id:'l1',text:'遠足の日、健は窓を流れる雨のしずくを見て、「外でお弁当を食べたかったな」と言った。'},
{id:'l2',text:'先生は、屋内でできる宝探しを用意したと伝えた。'},
{id:'l3',text:'健は地図を広げ、「この印はどこだろう」と友達を呼んだ。'},
{id:'l4',text:'帰りに空が明るくなると、健は「次は外でもやりたいな」と話した。'}],questions:[
{id:'HF05-Q1',kind:'feeling',prompt:'健の気持ちの変化について、本文に最も合う説明は？',options:['雨を見て初めから宝探しを楽しみにしていた。','遠足ができず残念に思ったまま、何もしなかった。','外での活動ができず残念だったが、屋内の活動にも興味を持った。'],correct:2,evidence:['l1','l3'],explain:'雨の情景と「食べたかったな」は残念な思いを示す。地図を広げて友達を呼ぶ行動から、別の活動への興味が読み取れる。'},
{id:'HF05-Q2',kind:'limit',prompt:'最後の空の描写だけで、健の気持ちについて何が言える？',options:['空が明るいので、健の残念な気持ちは全て消えたと断定できる。','空の変化は分かるが、健の気持ちを読むには会話や行動も確かめる必要がある。','空が明るくなったので、健は友達を嫌いになった。'],correct:1,evidence:['l4'],explain:'情景は心情の手がかりになることがあるが、天気と心情は必ず一致しない。健の言葉や行動も合わせて考えよう。'}]},
{id:'HF06',title:'二人の展示係',band:'小5・6',lines:[
{id:'l1',text:'展示の準備で、美咲は自分の描いた案を黒板に貼った。'},
{id:'l2',text:'亮が別の案を出すと、美咲は「そっちもいいね」と言いながら、すぐには自分の紙を外さなかった。'},
{id:'l3',text:'亮は「どちらかだけじゃなく、組み合わせない？」と、二枚の案の共通点に丸をつけた。'},
{id:'l4',text:'美咲は自分の案を亮の案の横に移し、「この部分なら一緒に使えそう」と書き加えた。'}],questions:[
{id:'HF06-Q1',kind:'feeling',prompt:'美咲の心情と考え方の変化を説明するなら、どれが最も適切か。',options:['自分の案にも思いがありながら、亮の提案を取り入れて一緒に考えようとしている。','自分の案を完全に否定し、亮の案だけに決めた。','亮と話すことを拒み、自分の案だけを通そうとしている。'],correct:0,evidence:['l2','l3','l4'],explain:'紙を外さない行動には自分の案への思いがうかがえる。亮の提案の後、案を並べて書き加える行動から共同で考える姿勢が読める。'},
{id:'HF06-Q2',kind:'limit',prompt:'亮が二枚の案を組み合わせようとした理由について、本文に最も合う考えは？',options:['美咲の案が全て間違いだと思っていたと断定できる。','美咲が悲しんで泣いたためだと分かる。','両方を生かす提案をしたことは分かるが、内心の動機の全ては書かれていない。'],correct:2,evidence:['l3'],explain:'亮が言ったこととしたことは本文にある。なぜそう提案したのかについて、書かれていない気持ちまで決めつけないようにしよう。'}]}
);
const feelingBands=['小1・2','小3・4','小5・6'];
feelingTasks.sort((a,b)=>feelingBands.indexOf(a.band)-feelingBands.indexOf(b.band));
const writingPrompts={
 'HF01-Q1':{min:20,max:40,prompt:'はじめと おわりの ことばを つかい、きもちの かわりかたを かこう。',sample:'うまくいえるか心配だったが、「できた！」と言い、うれしくなった。',checks:['はじめの気持ちを書いた','おわりの言葉を手がかりにした']},
 'HF04-Q1':{min:20,max:40,prompt:'れんの はじめと あとの ことばを つかって かこう。',sample:'「もういやだ」と言ったれんは、こんどはもう一度作ろうと思った。',checks:['はじめの言葉を使った','あとの気持ちを書いた']},
 'HF02-Q1':{min:40,max:70,prompt:'初めの様子・春の行動・直人の言葉や行動をつなげて説明しよう。',sample:'色えんぴつが見つからず困っていた直人は、春が貸してくれたことで安心し、「助かったよ」と言って絵をかき始めた。',checks:['初めの困った様子を書いた','春の行動と直人の変化をつないだ']},
 'HF05-Q1':{min:40,max:70,prompt:'雨を見たときと宝探しを始めるときの様子から、気持ちの変化を説明しよう。',sample:'健は雨で外のお弁当を楽しめず残念に思ったが、宝探しの地図を広げ、友達を呼ぶほど屋内の活動にも興味を持った。',checks:['雨の情景と発言に注目した','地図を広げた行動と気持ちをつないだ']},
 'HF03-Q1':{min:60,max:100,prompt:'遥の言葉と行動を根拠に、引き継ぎへの複雑な気持ちを説明しよう。',sample:'遥はノートの角を何度もなでており、役目への思いが残っていると考えられる。一方で、相手の前へノートを押し出し「任せるね」と言い、下級生に仕事を託そうとしている。',checks:['ノートをなでた行動に触れた','引き継ぐ言葉や行動を根拠にした','一つの気持ちに断定しなかった']},
 'HF06-Q1':{min:60,max:100,prompt:'美咲の行動の前後と亮の提案を結び付け、考え方の変化を説明しよう。',sample:'美咲は自分の案をすぐには外さず、自分の案にも思いがあると考えられる。しかし亮が二枚の共通点を示すと、案を横に並べて書き加え、相手の考えも取り入れて共同で考えようとしている。',checks:['初めの行動を根拠にした','亮の提案と美咲の変化をつないだ','本文にない気持ちを断定しなかった']}
};
function feelingWriting(id){return writingPrompts[id]||null;}
function feelingCount(value){return Array.from(String(value??'').replace(/\s/gu,'')).length;}


/* Two accounts of one event. The speakers' observations, intentions and
   interpretations are deliberately distinguishable. */
const perspectiveTasks=[
{id:'PC01',title:'げんかんの かさ',band:'小1・2',views:[{id:'A',label:'あおいの おはなし'},{id:'B',label:'えまの おはなし'}],lines:[
{id:'l1',view:'A',text:'かえりに、ぼくは げんかんで かさを さがしていた。'},
{id:'l2',view:'A',text:'えまが かさを さしだしたので、ぼくは かして くれると おもった。'},
{id:'l3',view:'B',text:'げんかんで、わたしは あおいに かさを さしだした。'},
{id:'l4',view:'B',text:'あおいの かさに にていたので、あおいの ものか たしかめたかった。'}],questions:[
{id:'PC01-Q1',kind:'perspective',prompt:'ふたりは、かさを さしだした ことを どう かんがえていた？',options:['ふたりとも かさを かす つもりだった。','あおいは かりられると おもい、えまは だれの かさか たしかめたかった。','えまは かさを すてる つもりだった。'],correct:1,evidence:['l2','l4'],explain:'２ばんは あおいの おもい、４ばんは えまが したかった こと。おなじ こうどうでも、ふたりの かんがえは ちがうね。'},
{id:'PC01-Q2',kind:'limit',prompt:'この かさが だれの ものか、もう わかる？',options:['あおいの ものだと きまった。','えまの ものだと きまった。','まだ だれの ものか きめられない。'],correct:2,evidence:['l2','l4'],explain:'あおいは かして くれると おもい、えまは にていると おもっただけ。だれの かさかを たしかめた けっかは かいていないよ。'}]},
{id:'PC02',title:'はずされた絵',band:'小3・4',views:[{id:'A',label:'美香から見た出来事'},{id:'B',label:'真一から見た出来事'}],lines:[
{id:'l1',view:'A',text:'昼休み、わたしの絵が掲示板から外され、机の上に置かれていた。'},
{id:'l2',view:'A',text:'真一が外したと聞き、わたしの絵が気に入らなかったのかなと思った。'},
{id:'l3',view:'B',text:'掲示板の絵の角がはがれかけていたので、ぼくは絵を外して机の上に置いた。'},
{id:'l4',view:'B',text:'紙が破れないように、貼り直すためのテープを取りに行った。'}],questions:[
{id:'PC02-Q1',kind:'perspective',prompt:'絵を外したことについて、二人の考えの違いは？',options:['美香は絵を嫌われたかもしれないと思い、真一は紙を守って貼り直そうとした。','二人とも絵を捨てようとした。','美香は貼り直そうと考え、真一は絵を嫌っていた。'],correct:0,evidence:['l2','l3','l4'],explain:'美香の推測は２ばん。真一の見た状況と目的は３・４ばん。相手の行動を見て思ったことと、本人が説明した目的を区別しよう。'},
{id:'PC02-Q2',kind:'common',prompt:'二人の話から共通して確認できる出来事は？',options:['絵が嫌いだった。','絵が破れてしまった。','絵が掲示板から外され、机の上に置かれた。'],correct:2,evidence:['l1','l3'],explain:'１ばんと３ばんには、絵を外して机に置いたという共通する出来事がある。嫌われたという考えや、紙が破れたという内容は共通する事実ではない。'}]},
{id:'PC03',title:'新聞の最後の欄',band:'小5・6',views:[{id:'A',label:'遥の考え'},{id:'B',label:'湊の考え'}],lines:[
{id:'l1',view:'A',text:'新聞の最後の欄に、私は写真を入れる案を出した。'},
{id:'l2',view:'A',text:'活動の様子が一目で伝わり、読む人に興味を持ってもらえると思ったからだ。'},
{id:'l3',view:'B',text:'新聞の最後の欄を決める話し合いで、写真を載せる案を聞いた。'},
{id:'l4',view:'B',text:'私は、写真だけでは活動の理由が伝わりにくいと考え、取材で聞いた言葉を載せる案を出した。'}],questions:[
{id:'PC03-Q1',kind:'perspective',prompt:'二人の案と、それぞれが重視することの組み合わせは？',options:['遥は理由の説明を重視し、湊は一目で見て分かることだけを重視する。','遥は写真で様子を伝えること、湊は取材の言葉で活動の理由を伝えることを重視する。','二人とも理由を伝える必要はないと考える。'],correct:1,evidence:['l1','l2','l4'],explain:'１・２ばんの遥は写真の伝わりやすさ、４ばんの湊は言葉による理由の説明を重視している。違う案でも、読み手への伝え方について考えている。'},
{id:'PC03-Q2',kind:'common',prompt:'二人の考えの共通点として最も適切なものは？',options:['活動について読者に伝わる新聞にしたい。','写真を必ず使わなければならない。','取材した言葉は必要ない。'],correct:0,evidence:['l2','l4'],explain:'２ばんでは活動の様子が伝わること、４ばんでは活動の理由が伝わることを考えている。重視する点は違っても、読者に活動を伝えるという目的は共通している。'}]}
];
Object.assign(writingPrompts,{
 'PC01-Q1':{min:20,max:40,prompt:'あおいと えまの かんがえの ちがいを かこう。',sample:'あおいはかしてくれると思い、えまはだれのかさかたしかめたかった。',checks:['あおいが思ったことを書いた','えまがしたかったことを区別した']},
 'PC02-Q1':{min:40,max:70,prompt:'美香の受け止め方と、真一が絵を外した理由の違いを説明しよう。',sample:'美香は絵を嫌われたのかと思ったが、真一は絵の角がはがれかけていたため、紙を守って貼り直そうとした。',checks:['美香の考えを事実と区別した','真一が見た状況と目的を説明した']},
 'PC03-Q1':{min:60,max:100,prompt:'遥と湊の案の違いと、二人が共通して目指していることを、本文を根拠に説明しよう。',sample:'遥は写真によって活動の様子を一目で伝え、読者の興味を引こうとした。一方、湊は取材の言葉で活動の理由を伝えようとした。方法は違うが、どちらも活動を読者に伝えたいと考えている。',checks:['遥の案とその理由を書いた','湊の案とその理由を書いた','二人に共通する目的を説明した']}
});
const writingSources=[...feelingTasks,...perspectiveTasks];
function bridgeGroups(t){if(!t.views)return [{id:'',label:'',lines:t.lines}];return t.views.map(v=>({...v,lines:t.lines.filter(l=>l.view===v.id)}));}
function bridgeSpeech(t){return bridgeGroups(t).map(v=>(v.label?v.label+'。':'')+v.lines.map(l=>(t.lines.indexOf(l)+1)+'ばん。'+l.text).join(' ')).join(' ');}
function bridgeViewLabel(t,l){return t.views?.find(v=>v.id===l.view)?.label||'';}

const bridgeCatalog=[...bridgeTasks,...writingSources];

const bridgeLabels={reason:'わけ',feeling:'きもちの かわりかた',sequence:'じゅんばん',limit:'文から わかる はんい',perspective:'二人の 見方の ちがい',common:'二人に 共通すること'};
function bridgeFind(id){return bridgeCatalog.find(t=>t.id===id)||null;}
function bridgeEvaluate(t,q,selected,picked){
 if(!t||!q||!t.questions.includes(q)||!Array.isArray(selected)||!Number.isInteger(picked)||picked<0||picked>=q.options.length||!selected.length||new Set(selected).size!==selected.length||!selected.every(id=>t.lines.some(l=>l.id===id)))return null;
 const covered=q.evidence.every(id=>selected.includes(id));return {answer:picked===q.correct,evidence:{covered,exact:covered&&selected.length===q.evidence.length}};
}


const paperEsc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function bridgePaper(id,kind='problem'){
 const t=bridgeFind(id);if(!t||!['problem','answer'].includes(kind))return '';
 const ans=kind==='answer',code='S13-'+t.id,e=paperEsc;
 let h='<article class="fp-paper sb-paper" data-sb-paper-kind="'+kind+'"><div class="fp-head"><p>まなびたね ｜ 読解探偵団　'+(t.views?'ふたりの 見方を 読む':t.band?'きもちの たんてい':'えから おはなしへ')+'</p><h1>'+e(t.title)+'</h1><p>'+code+' ｜ '+e(t.band||'入門')+' ｜ '+(ans?'解答・指導ガイド':'問題用紙')+'</p></div>';
 if(!ans)h+='<p class="fp-name">日付：＿＿月＿＿日　名前：＿＿＿＿＿＿＿＿</p><div class="ca-paper-steps"><span><b>1</b> 文に線を引く</span><span><b>2</b> 答えを選ぶ</span><span><b>3</b> 理由を書く・話す</span></div>';
 if(t.sceneId)h+='<p class="fp-small">同じ場面絵から作った独立した架空の物語です。この用紙は文章だけで解けます。</p>';
 h+='<h2>本文</h2><div class="ca-paper-lines">'+t.lines.map((l,i)=>'<div class="ca-paper-line" data-sb-paper-line="'+l.id+'"><b>'+(i+1)+'</b><span>'+(t.views?'<small class="pc-paper-speaker">'+e(bridgeViewLabel(t,l))+'</small>':'')+e(l.text)+'</span></div>').join('')+'</div>';
 h+=t.questions.map((q,i)=>'<section class="sb-paper-question" data-sb-paper-q="'+q.id+'"><h2>問'+(i+1)+'　'+e(q.prompt)+'</h2>'+(ans?'<p class="sb-paper-correct"><strong>答え：'+String.fromCharCode(65+q.correct)+'</strong>　'+e(q.options[q.correct])+'</p><div class="sb-paper-proof"><div><small>根拠の文</small><strong>'+q.evidence.map(id=>t.lines.findIndex(l=>l.id===id)+1).join('・')+'ばん</strong></div><span aria-hidden="true">→</span><div><small>読み取ったこと</small><strong>'+e(bridgeLabels[q.kind])+'</strong></div></div><p class="sb-paper-explanation">'+e(q.explain)+'</p>':'<div class="sb-paper-options">'+q.options.map((o,j)=>'<p><b>'+String.fromCharCode(65+j)+'</b>　'+e(o)+'</p>').join('')+'</div><div class="sb-paper-reason"><span>根拠の文：＿＿＿＿ばん</span><div>理由：<span class="sb-paper-blank"></span></div></div>')+'</section>').join('');
 if(ans)h+='<div class="sb-paper-coach"><strong>家庭・授業での声かけ</strong><p>「どの言葉からそう思った？」「ほかの読み方はある？」と尋ねます。答えと根拠を別々に確かめ、本文で説明できる別の表現も認めましょう。</p></div>';
 return h+'<p class="fp-footer">'+code+' ｜ アプリの教材ID検索で同じ文を練習できます。独自教材・教員レビュー前。</p></article>';
}


/* Evidence maps distinguish exact words from interpretations. A context node is
   not an additional required answer-key line. */
const feelingMaps={
 HF01:{type:'change',notes:['はじめの ことば','かわる きっかけ','おわりの ことば'],nodes:[
 ['l1','うまく いえるかな','しんぱいしている と よめる'],
 ['l2','ゆっくりで いいよ','ともだちが おうえんした'],
 ['l4','できた！','うれしさが つたわる']],limit:'次の はっぴょうも できるかは、まだ わからない。'},
 HF04:{type:'change',notes:['はじめの ことば','かわる きっかけ','あとで いった ことば'],nodes:[
 ['l1','もう いやだ','やめたい きもちが うかがえる'],
 ['l2','いっしょに つくろう','まいが いっしょに やろうと さそった'],
 ['l3','こんどは おおきいのを したに しよう','もう 一ど ためそうと している']],limit:'とうが もう できたとは かいて いない。'},
 HF02:{type:'change',notes:['初めの様子','相手がしたこと','その後の言葉・行動'],nodes:[
 ['l1','手を止めた','色えんぴつがなく困っていると読める'],
 ['l2','これ、使っていいよ','春が色えんぴつを貸そうとした'],
 ['l3','ありがとう。助かったよ','助けを受けて安心したと読める']],limit:'春の内心のすべてまで断定することはできない。'},
 HF05:{type:'change',notes:['初めの会話・情景','出来事の変化','その後の行動・会話'],nodes:[
 ['l1','外でお弁当を食べたかったな','外での活動ができず残念に思っている'],
 ['l2','屋内でできる宝探し','別の活動が用意された'],
 ['l3','この印はどこだろう','宝探しへの興味がうかがえる']],limit:'空が明るくなったという情景だけで、残念さがすべて消えたとはいえない。'},
 HF03:{type:'complex',notes:['役目への思いを支える表現','相手の発言とそれへの行動','引き継ぐ意思を支える表現'],nodes:[
 ['l2','ノートの角を何度もなでた','仕事やノートへの思いが残っているとも読める'],
 ['l3','ノートをそっと相手の前に押し出した','相手の提案を受け入れようとする行動'],
 ['l4','任せるね。困ったら聞いて','相手に託す意思を示している']],limit:'役目への思いと引き継ぐ意思は両立する。寂しさ一つに断定しない。'},
 HF06:{type:'complex',notes:['自分の案への思いを支える行動','相手の提案','その後の行動・考え方'],nodes:[
 ['l2','すぐには自分の紙を外さなかった','自分の案も大切にしたいと読める'],
 ['l3','どちらかだけじゃなく、組み合わせない？','亮が両方の案を生かす提案をした'],
 ['l4','この部分なら一緒に使えそう','共同で考える姿勢がうかがえる']],limit:'美咲が自分の案を完全に捨てたとはいえない。亮の内心もすべては分からない。'}
};

Object.assign(feelingMaps,{
 PC01:{type:'perspective',notes:['あおいの おもい','えまの かんがえ','ふたりが みた できごと'],nodes:[
 ['l2','かして くれると おもった','あおいは、かりられると おもった'],
 ['l4','あおいの ものか たしかめたかった','えまは、だれの かさか たしかめたかった'],
 ['l3','あおいに かさを さしだした','おなじ かさを さしだす できごとを みている']],limit:'にているだけでは、だれの かさかは きまらない。'},
 PC02:{type:'perspective',notes:['美香の受け止め方','真一が見た状況','真一の目的'],nodes:[
 ['l2','わたしの絵が気に入らなかったのかな','美香は嫌われたのかもしれないと推測した'],
 ['l3','絵の角がはがれかけていた','真一は紙の状態を見て外した'],
 ['l4','貼り直すためのテープを取りに行った','真一の目的は紙を守り貼り直すことだった']],limit:'美香の推測と真一の説明は別。相手の内心を行動だけから決めつけない。'},
 PC03:{type:'perspective',notes:['遥の案','遥の案の理由','湊の案と理由'],nodes:[
 ['l1','写真を入れる案を出した','遥は写真を載せたい'],
 ['l2','読む人に興味を持ってもらえる','活動の様子を分かりやすく伝えたい'],
 ['l4','取材で聞いた言葉を載せる案を出した','湊は言葉で活動の理由も伝えたい']],limit:'方法の違いがあっても読者に活動を伝えたい目的は共通。どちらの案に決まったかは書かれていない。'}
});

function feelingMap(id){const t=writingSources.find(x=>x.id===id),raw=feelingMaps[id];if(!t||!raw)return null;const q=t.questions[0];return {type:raw.type,notes:raw.notes.slice(),limit:raw.limit,nodes:raw.nodes.map(([line,quote,reading],i)=>({line,number:t.lines.findIndex(x=>x.id===line)+1,quote,reading,label:raw.notes[i],required:q.evidence.includes(line)}))};}
function writingId(id){if(!feelingMap(id))return null;return /^HF\d{2}$/.test(id)?id.replace('HF','HW'):/^PC\d{2}$/.test(id)?id.replace('PC','PX'):null;}
function writingTask(id){const source=/^HW\d{2}$/.test(id)?id.replace('HW','HF'):/^PX\d{2}$/.test(id)?id.replace('PX','PC'):id;const t=writingSources.find(x=>x.id===source),map=feelingMap(source);if(!t||!map)return null;return {id:writingId(source),source,t,map,w:feelingWriting(t.questions[0].id),q:t.questions[0]};}
function renderFeelingMap(id){const m=feelingMap(id);if(!m)return '';const e=paperEsc;return '<section class="hf-map'+(m.type==='perspective'?' pc-map':'')+'" data-hf-map="'+id+'"><h3>'+(m.type==='perspective'?'二人の 見方を くらべる':m.type==='complex'?'二つの思い・考えをつなぐ':'心情の変化をたどる')+'</h3><p class="hf-map-note">本文の言葉と、そこから読み取れることを分けて見よう。</p><div class="hf-map-flow">'+m.nodes.map((n,i)=>(i&&m.type!=='perspective'?'<span class="hf-map-arrow" aria-hidden="true">↓</span>':'')+'<div class="hf-map-node" data-hf-line="'+n.line+'"><small>'+e(n.label)+' ｜ '+n.number+'ばん'+(n.required?'・根拠例':'・場面の手がかり')+'</small><div><span>本文</span><strong>「'+e(n.quote)+'」</strong></div><div><span>読み取り</span><p>'+e(n.reading)+'</p></div></div>').join('')+'</div><div class="hf-map-limit"><strong>まだ 決められないこと</strong><p>'+e(m.limit)+'</p></div></section>';}
function writingPaper(id,kind='problem'){const d=writingTask(id);if(!d||!['problem','answer'].includes(kind))return '';const {t,map,w,q}=d,ans=kind==='answer',e=paperEsc,code='S13-'+d.id,cols=w.max<=70?10:20;
 let h='<article class="fp-paper hf-writing-paper" data-hw-kind="'+kind+'"><div class="fp-head"><p>まなびたね ｜ 読解探偵団　'+(t.views?'視点比較記述':'心情記述')+'</p><h1>'+e(t.title)+'</h1><p>'+code+' ｜ '+e(t.band)+' ｜ '+(ans?'解答・指導ガイド':'問題用紙')+'</p></div>';
 if(!ans)h+='<p class="fp-name">日付：＿＿月＿＿日　名前：＿＿＿＿＿＿＿＿</p>';
 h+='<h2>本文</h2><div class="ca-paper-lines">'+t.lines.map((l,i)=>'<div class="ca-paper-line'+(ans&&q.evidence.includes(l.id)?' ca-paper-evidence':'')+'" data-hw-source="'+l.id+'"><b>'+(i+1)+'</b><span>'+(t.views?'<small class="pc-paper-speaker">'+e(bridgeViewLabel(t,l))+'</small>':'')+e(l.text)+'</span></div>').join('')+'</div><h2>問い</h2><p>'+e(w.prompt)+'（目安 '+w.min+'〜'+w.max+'字）</p>';
 if(ans){h+=renderFeelingMap(t.id)+'<h2>解答例（'+feelingCount(w.sample)+'字）</h2><p class="hf-sample">'+e(w.sample)+'</p><h2>自己確認の観点</h2><ul class="hf-checklist">'+w.checks.map(x=>'<li>'+e(x)+'</li>').join('')+'</ul><p class="fp-small">本文で支えられる別の表現も認めましょう。字数は目安で、内容の自動採点・能力判定はしません。</p>';}
 else{h+='<h2>根拠・構成メモ</h2><div class="hf-paper-notes">'+map.notes.map((n,i)=>'<div><strong>'+(i+1)+' '+e(n)+'</strong><p>文の番号：＿＿＿</p><div class="hf-note-blank"></div></div>').join('')+'</div><h2>自分の 言葉で 書こう</h2><div class="hf-cells" data-hw-cols="'+cols+'" style="--hf-cols:'+cols+'">'+Array.from({length:w.max},(_,i)=>'<span class="hf-cell"'+((i+1)%cols===0?' data-count="'+(i+1)+'"':'')+'></span>').join('')+'</div><p class="fp-small">句読点も一マス。空白を除く字数は目安です。読み返して、根拠と気持ちがつながっているか確認しよう。</p>';}
 return h+'<p class="fp-footer">'+code+' ｜ 教材IDから同じ記述練習へ。独自教材・教員レビュー前。</p></article>';
}

const api={schemaVersion:1,feelingMap,renderFeelingMap,writingId,writingTask,writingPaper,bridgeTasks,feelingTasks,perspectiveTasks,writingSources,bridgeGroups,bridgeSpeech,feelingBands,feelingWriting,feelingCount,bridgeCatalog,bridgeLabels,bridgeFind,bridgeEvaluate,bridgePaper,tasks,find,evaluate,sourceText,assetManifest,evidenceRegion,decodePart,loadBase64,loadBytes,loadImage,discardImage};if(typeof module==='object'&&module.exports)module.exports=api;g.SceneLab=api;
})(globalThis);
