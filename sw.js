/* Scope-specific versioned offline shell. No automatic activation over open tabs. */
const BASE=new URL(self.registration.scope);
const PREFIX='manabitane-s13-shell:'+BASE.pathname+':';
const CACHE=PREFIX+'1.0.0-rc.27';
const ASSETS=['./','./index.html','./style.css','./content.js','./training.js','./choice-lab.js','./long-read.js','./aptitude.js','./info-lab.js','./low-grade.js','./middle-grade.js','./advanced-long.js','./advanced-aptitude.js','./exam-extension.js','./explanation-extension.js','./paired-texts.js','./curriculum.js','./engine.js','./reading-aid.js','./print-studio.js','./r08-lab.js','./reading-map.js','./writing-lab.js','./writing-print.js','./picture-lab.js','./scene-lab.js','./story-lab.js','./feature-lab.js','./feature-print.js','./cause-lab.js','./exam-packs.js','./app.js','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
const URLS=new Set(ASSETS.map(p=>new URL(p,BASE).href));
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll([...URLS].map(u=>new Request(u,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.origin!==BASE.origin)return;const canonical=new URL(u.pathname,u.origin).href;if(!URLS.has(canonical))return;const navigation=e.request.mode==='navigate';const isShell=canonical===BASE.href||canonical===new URL('./index.html',BASE).href;if(navigation&&!isShell)return;const key=navigation?new URL('./index.html',BASE).href:canonical;e.respondWith(caches.open(CACHE).then(c=>c.match(key)).then(r=>r||fetch(e.request)));});
