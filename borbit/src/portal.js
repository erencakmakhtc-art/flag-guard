// Portal layer: CrazyGames SDK v3 when the page carries it, plain browser otherwise.
let S=null,playing=false;const mem={};
export const portal={on:false,muted:false,onMute(){},locale:(navigator.language||'en').slice(0,2).toLowerCase(),device:null,adsOff:false,
  async init(){// their rule: English first for everyone there; Turkish stays one tap away in the settings
    if(document.querySelector('script[src*="crazygames-sdk"]'))this.locale='en';
    const C=window.CrazyGames;if(!C?.SDK)return;try{await Promise.race([C.SDK.init(),new Promise((_,x)=>setTimeout(()=>x(Error('sdk timeout')),8000))]);if(C.SDK.environment==='disabled')return;S=C.SDK;this.on=true;const i=S.user?.systemInfo;if(i)this.device=i.device?.type||null
    const g=()=>{this.muted=!!S.game.settings?.muteAudio;this.onMute(this.muted)};g();S.game.addSettingsChangeListener?.(g)}catch(e){console.warn('portal',e)}},
  get(k){try{return S?.data?S.data.getItem(k):localStorage.getItem(k)}catch{return mem[k]??null}},
  set(k,v){mem[k]=v;try{S?.data?S.data.setItem(k,v):localStorage.setItem(k,v)}catch{}},
  loadStart(){try{S?.game.loadingStart()}catch{}},loadStop(){try{S?.game.loadingStop()}catch{}},
  start(){if(playing)return;playing=true;try{S?.game.gameplayStart()}catch{}},stop(){if(!playing)return;playing=false;try{S?.game.gameplayStop()}catch{}},
  happy(){try{S?.game.happytime()}catch{}},
  get ads(){return !!S?.ad&&!this.adsOff},
  // CrazyGames shows no ads in Basic Launch, so an ad button there would do nothing. Set to true for Full Launch
  get rewarded(){return false&&this.ads},
  // resolves true only when an ad was really watched; an ad that never answers must not lock the game
  ad(type,pre,post){return new Promise(ok=>{if(!this.ads)return ok(false);let done=false,on=false;const fin=r=>{if(done)return;done=true;if(on)post?.();ok(r)};setTimeout(()=>{if(!on)fin(false)},7000);
    try{S.ad.requestAd(type,{adStarted:()=>{if(done)return;on=true;pre?.()},adFinished:()=>fin(true),adError:e=>{if(/disabled|basic/i.test(String(e?.code||'')+String(e?.message||'')))this.adsOff=true;fin(false)}})}catch{fin(false)}})}};
