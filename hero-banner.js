/* Optional, decorative home hero. No network until media is configured; no learning data. */
(function(g){'use strict';
const names={poster:'dokkai-hero-poster.webp',webm:'dokkai-hero-web.webm',mp4:'dokkai-hero-web.mp4'};
function valid(config){return !!config&&Object.keys(names).every(k=>config[k]===names[k]);}
function render(primary,secondary,preview,counts){return '<section class="hero hero-banner" aria-label="読解探偵団"><div class="hero-copy"><p class="eyebrow">まなびたね ｜ 読解探偵団</p><h1>読むことが、<br>発見になる。</h1><p class="tagline">文章の手がかりを見つけて、根拠をつなごう。</p><p class="hero-steps">読む・線を引く・理由を考える</p><div class="hero-actions">'+primary+secondary+'</div></div><div class="hero-visual"><div class="hero-fallback">'+preview+'</div><div class="hero-media" hidden><img class="hero-poster" alt="" width="1280" height="548"><video class="hero-video" muted playsinline preload="none" aria-hidden="true"></video><button type="button" class="hero-motion" hidden>動画を再生</button></div></div></section><div class="hero-stats" aria-label="教材の数">'+counts.map(([n,label])=>'<div><strong>'+Number(n)+'</strong><small>'+label+'</small></div>').join('')+'</div>';}
let playedThisPage=false;
function mount(root,config,env){if(!valid(config)||!root?.querySelector||!env?.matchMedia)return ()=>{};const hero=root.querySelector('.hero-banner');if(!hero?.querySelector)return ()=>{};const media=hero.querySelector('.hero-media'),poster=hero.querySelector('.hero-poster'),video=hero.querySelector('.hero-video'),button=hero.querySelector('.hero-motion');if(!media||!poster||!video||!button)return ()=>{};
let disposed=false,loaded=false,failed=false,source=0,started=false,wantPlay=false;const m=env.matchMedia('(prefers-reduced-motion: reduce)'),connection=env.navigator?.connection;const candidates=video.canPlayType('video/webm; codecs="vp9"')?[config.webm,config.mp4]:[config.mp4,config.webm];const listeners=[];function on(target,event,fn){target?.addEventListener?.(event,fn);listeners.push([target,event,fn]);}
function label(){const offline=env.navigator?.onLine===false;button.disabled=offline;button.textContent=offline?'オフライン：静止画':video.ended?'もう一度 再生':video.paused?'動画を再生':'動画を止める';button.setAttribute('aria-label',button.textContent);}
function pause(){wantPlay=false;video.pause();label();}
function play(){if(disposed||failed||!loaded||env.navigator?.onLine===false)return;playedThisPage=true;wantPlay=true;if(!started){started=true;video.muted=true;video.src=candidates[source];}if(video.ended)video.currentTime=0;const p=video.play();p?.catch?.(()=>{if(!disposed)label();});}
on(poster,'load',()=>{if(disposed||loaded)return;loaded=true;hero.dataset.media='ready';media.hidden=false;button.hidden=false;label();if(!playedThisPage&&!m.matches&&!connection?.saveData&&env.navigator?.onLine!==false&&!env.document?.hidden)play();});
on(poster,'error',()=>{if(!disposed){media.hidden=true;delete hero.dataset.media;}});
on(video,'loadeddata',()=>{if(!disposed)hero.dataset.frame='ready';});
for(const e of ['play','pause','ended'])on(video,e,()=>{if(!disposed)label();});
on(video,'error',()=>{if(disposed||failed)return;if(env.navigator?.onLine===false){pause();started=false;source=0;delete hero.dataset.frame;video.removeAttribute('src');return;}if(source===0){source=1;delete hero.dataset.frame;video.src=candidates[source];if(wantPlay&&!env.document?.hidden)play();else label();}else{failed=true;delete hero.dataset.frame;button.hidden=true;}});
on(button,'click',()=>{if(video.paused||video.ended)play();else pause();});
on(m,'change',()=>{if(m.matches)pause();});on(env.document,'visibilitychange',()=>{if(env.document.hidden)pause();});on(env,'pagehide',pause);on(env,'offline',pause);on(env,'online',label);
poster.src=config.poster;if(poster.complete&&poster.naturalWidth>0){loaded=true;hero.dataset.media='ready';media.hidden=false;button.hidden=false;label();if(!playedThisPage&&!m.matches&&!connection?.saveData&&env.navigator?.onLine!==false&&!env.document?.hidden)play();}
return ()=>{if(disposed)return;disposed=true;for(const [t,e,f] of listeners)t?.removeEventListener?.(e,f);video.pause();video.removeAttribute('src');video.load();};}
const api={names,valid,render,mount};if(typeof module==='object'&&module.exports)module.exports=api;g.DokkaiHero=api;
})(globalThis);
