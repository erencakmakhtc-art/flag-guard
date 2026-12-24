// GameMonetize package only: gives the game's portal layer (src/portal.js) the shape it knows, with GameMonetize's SDK behind it.
// That SDK has one kind of ad (showBanner) and says SDK_GAME_PAUSE when it starts and SDK_GAME_START when the game may go on.
(()=>{// the packed models lie in this package as base64 text (their server refuses the packed files themselves)
const net=window.fetch.bind(window);window.fetch=(u,o)=>{const m=/^(data\/\w+)\.z(\?.*)?$/.exec(u);return m?net(m[1]+".txt"+(m[2]||""),o).then(async r=>{if(!r.ok)return r;const s=atob(await r.text()),b=new Uint8Array(s.length);for(let i=0;i<b.length;i++)b[i]=s.charCodeAt(i);return new Response(b,{headers:{'content-length':b.length}})}):net(u,o)};
window.FT_PORTAL=1;window.FT_ADS=1;const set={muteAudio:false},ls=[];let run=null,playing=false,pass=false,held=false;
const mute=v=>{if(set.muteAudio===v)return;set.muteAudio=v;for(const f of ls)try{f(set)}catch{}};
// an ad the game did not ask for (their verify window has buttons for it) stops the battle and lets it go on afterwards
window.__gmEv=n=>{const a=window.__app;if(n==='SDK_GAME_PAUSE'){playing=true;mute(true);if(run)run.started?.();else if(a?.state==='battle'){a.pauseB();held=a.state==='pause'}}
 else if(n==='SDK_GAME_START'){playing=false;mute(false);if(run)run.end(true);else if(held&&a?.state==='pause')a.resume();held=false}};
for(const n of window.__gmQ||[])window.__gmEv(n);window.__gmQ=[];
const show=(started,done)=>{const s=window.sdk;let over=false;const me={started,end(ok){if(over)return;over=true;if(run===me)run=null;if(playing){playing=false;mute(false)}done(ok)}};if(typeof s?.showBanner!=='function'||run)return done(false);run=me;try{s.showBanner()}catch{return me.end(false)}
 // no ad to show: the game goes on by itself; an ad that never reports its end does not lock the game
 setTimeout(()=>{if(!playing)me.end(false)},3500);setTimeout(()=>me.end(true),90000)};
// an ad also comes between the result screen and the camp, by the player's own click
addEventListener('click',e=>{const b=e.target.closest?.('#res [data-a=camp]');if(!b)return;if(pass){pass=false;return}e.stopImmediatePropagation();e.preventDefault();if(run)return;show(null,()=>{pass=true;b.click();pass=false})},true);
addEventListener('keydown',e=>{if(['ArrowDown','ArrowUp',' '].includes(e.key)&&e.target.tagName!=='INPUT')e.preventDefault()});
window.CrazyGames={SDK:{environment:'gamemonetize',init:async()=>{},
 game:{settings:set,addSettingsChangeListener(f){ls.push(f)},loadingStart(){},loadingStop(){},gameplayStart(){},gameplayStop(){},happytime(){}},
 ad:{requestAd(k,c){show(()=>c.adStarted(),ok=>ok?c.adFinished():c.adError())}}}}})();
