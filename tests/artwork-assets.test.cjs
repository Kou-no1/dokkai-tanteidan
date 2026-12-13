const assert=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),path=require('node:path');
const D=require('../case-files.js'),root=path.resolve(__dirname,'..');
const u24=(b,i)=>b[i]+(b[i+1]<<8)+(b[i+2]<<16);
// Container metadata check, not a decoder. Reject animated/truncated or inconsistent RIFF files.
function webp(b){
 if(!Buffer.isBuffer(b)||b.length<20||b.toString('ascii',0,4)!=='RIFF'||b.toString('ascii',8,12)!=='WEBP'||b.readUInt32LE(4)+8!==b.length)throw Error('invalid WebP container');
 let canvas=null,frame=null,off=12;
 while(off+8<=b.length){
  const tag=b.toString('ascii',off,off+4),len=b.readUInt32LE(off+4),start=off+8,end=start+len,next=end+(len%2);
  if(next>b.length)throw Error('truncated chunk');
  if(tag==='ANIM'||tag==='ANMF')throw Error('animated WebP');
  if(tag==='VP8X'){if(len!==10||canvas||(b[start]&2))throw Error('invalid/animated VP8X');canvas=[1+u24(b,start+4),1+u24(b,start+7)];}
  if(tag==='VP8L'){if(frame||len<5||b[start]!==0x2f)throw Error('invalid VP8L');const bits=b.readUInt32LE(start+1);frame=[1+(bits&0x3fff),1+((bits>>>14)&0x3fff)];}
  if(tag==='VP8 '){if(frame||len<10||(b[start]&1)||b[start+3]!==0x9d||b[start+4]!==1||b[start+5]!==0x2a)throw Error('invalid VP8');frame=[b.readUInt16LE(start+6)&0x3fff,b.readUInt16LE(start+8)&0x3fff];}
  off=next;
 }
 if(off!==b.length||!frame||frame.some(n=>!n)||canvas&&canvas.some((n,i)=>n!==frame[i]))throw Error('invalid dimensions');
 return {width:frame[0],height:frame[1]};
}
test('three portrait registrations are optional, local, correctly sized and independently reviewed',()=>{
 const ids=['koto','shirube','tsuzuri'];assert.deepEqual(D.cast.map(c=>c.id),ids);
 for(const id of ids){
  const p=D.portrait(id);assert.equal(p.path,'guide-'+id+'.webp');assert.equal(p.ready,Object.hasOwn(D.portraitReady,id));
  const row={approved:true,path:p.path,width:480,height:480,bytes:70000,source:'QA fixture',rightsChecked:true,designChecked:true,answerLeakChecked:true};
  assert.equal(D.portrait(id,{[id]:row}).ready,true);
  for(const bad of [{approved:false},{path:'https://example.test/image.webp'},{path:'../guide-'+id+'.webp'},{width:960},{height:540},{bytes:80001},{bytes:0},{bytes:1.5},{source:' '},{rightsChecked:false},{designChecked:false},{answerLeakChecked:false}])assert.equal(D.portrait(id,{[id]:{...row,...bad}}).ready,false);
 }
 assert.equal(D.portrait('__proto__'),null);assert.equal(D.portrait('unknown'),null);
});
test('all committed case artwork and character portraits match reviewed local registrations and actual WebP metadata',()=>{
 const expected=new Set();
 for(const [registry,ids,resolve,max] of [[D.artworkReady,D.cases.map(c=>c.id),D.artwork,160000],[D.portraitReady,D.cast.map(c=>c.id),D.portrait,80000]]){
  for(const id of Object.keys(registry)){
   assert(ids.includes(id),id);const row=registry[id],p=resolve(id);assert(p?.ready,id);assert(!expected.has(p.path));expected.add(p.path);
   const b=fs.readFileSync(path.join(root,p.path));assert.equal(b.length,row.bytes,p.path);assert(b.length>0&&b.length<=max,p.path);assert.deepEqual(webp(b),{width:row.width,height:row.height},p.path);
  }
 }
 const files=fs.readdirSync(root).filter(n=>/^(case-cf\d+|guide-(koto|shirube|tsuzuri))\.webp$/i.test(n));
 assert.deepEqual(files.sort(),[...expected].sort(),'orphan artwork must stay outside public repository');
});
test('WebP container metadata parser rejects truncation and animated images and reads lossless dimensions',()=>{
 const chunk=(tag,body)=>{const h=Buffer.alloc(8);h.write(tag);h.writeUInt32LE(body.length,4);return Buffer.concat([h,body,Buffer.alloc(body.length%2)]);};
 const riff=(...chunks)=>{const h=Buffer.alloc(12);h.write('RIFF');h.writeUInt32LE(4+chunks.reduce((n,c)=>n+c.length,0),4);h.write('WEBP',8);return Buffer.concat([h,...chunks]);};
 const lossless=Buffer.alloc(5);lossless[0]=0x2f;lossless.writeUInt32LE(479|(479<<14),1);
 const valid=riff(chunk('VP8L',lossless));assert.deepEqual(webp(valid),{width:480,height:480});
 assert.throws(()=>webp(valid.subarray(0,valid.length-1)));assert.throws(()=>webp(riff(chunk('ANIM',Buffer.alloc(6)),chunk('VP8L',lossless))));
 const ext=Buffer.alloc(10);ext.writeUIntLE(959,4,3);ext.writeUIntLE(539,7,3);assert.throws(()=>webp(riff(chunk('VP8X',ext),chunk('VP8L',lossless))));
});
