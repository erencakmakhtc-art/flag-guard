// Portal layer of the GameDistribution package (takes the place of src/portal.js there, see ../gamedistribution.py).
// portal.br(fn): an ad break on the player's own click, never during a flight. From the click on the game stands still and is silent; fn (the button's own work) runs once the ad is over,
// or at once when the SDK is missing or refuses, or when no ad has begun in 8 s. fn(true) = an ad was shown. How often an ad really shows is the SDK's own business: every break asks.
const mem={};let fn=null,ad=false,t1=0,t2=0,z=-1e9;
const still=v=>{portal.hold=portal.muted=v;document.body.classList.toggle('gdhold',v);portal.onMute(v)};
const go=()=>{const f=fn,a=ad;fn=null;ad=false;clearTimeout(t1);clearTimeout(t2);still(false);f?.(a)};
const sdk=()=>typeof window.gdsdk?.showAd==='function'?window.gdsdk:null;
const ask=me=>{if(fn!==me)return;const S=sdk();if(!S){if(window.__gdFail||performance.now()-z>3500)go();else setTimeout(ask,150,me);return}
  t1=setTimeout(()=>{if(fn===me&&!ad)go()},8000);
  try{const p=S.showAd();p?.then?.(()=>setTimeout(()=>{if(fn===me)go()},300),()=>{if(fn===me)go()})}catch{if(fn===me)go()}};
export const portal={on:false,muted:false,hold:false,onMute(){},onAd(){},locale:(navigator.language||'en').slice(0,2).toLowerCase(),device:null,ads:false,rewarded:false,
  async init(){window.__gdEv=ev;for(const n of window.__gdQ||[])ev(n);window.__gdQ=[]},
  get(k){try{return localStorage.getItem(k)}catch{return mem[k]??null}},set(k,v){mem[k]=v;try{localStorage.setItem(k,v)}catch{}},
  loadStart(){},loadStop(){},start(){},stop(){},happy(){},ad:async()=>false,
  br(f){if(fn||portal.hold||performance.now()-z<300)return;z=performance.now();fn=f;still(true);ask(f)}};
// an ad that begins late still stops the game and gives it back paused
function ev(n){if(n==='SDK_GAME_PAUSE'){ad=true;if(!fn)portal.onAd();still(true);clearTimeout(t2);t2=setTimeout(()=>{if(ad)go()},180000)}else if(n==='SDK_GAME_START'&&(ad||fn))go()}
