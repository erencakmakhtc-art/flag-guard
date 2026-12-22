// Portal layer: CrazyGames SDK v3 when its script is on the page, plain browser otherwise.
let S=null,env='none',playing=false;const mem={};
export const portal={on:false,muted:false,onMute:()=>{},locale:(navigator.language||'en').slice(0,2),device:null,
  async init(){const C=window.CrazyGames;if(!C?.SDK)return;try{await C.SDK.init();env=C.SDK.environment;if(env==='disabled')return;S=C.SDK;this.on=true;const i=S.user?.systemInfo;if(i){this.locale=(i.locale||this.locale).slice(0,2);this.device=i.device?.type||null}const g=()=>{this.muted=!!S.game.settings?.muteAudio;this.onMute(this.muted)};g();S.game.addSettingsChangeListener?.(g)}catch(e){console.warn('portal',e)}},
  get(k){try{return S?.data?S.data.getItem(k):localStorage.getItem(k)}catch{return mem[k]??null}},
  set(k,v){try{S?.data?S.data.setItem(k,v):localStorage.setItem(k,v)}catch{mem[k]=v}},
  loadStart(){try{S?.game.loadingStart()}catch{}},loadStop(){try{S?.game.loadingStop()}catch{}},
  start(){if(playing)return;playing=true;try{S?.game.gameplayStart()}catch{}},stop(){if(!playing)return;playing=false;try{S?.game.gameplayStop()}catch{}},
  happy(){try{S?.game.happytime()}catch{}},
  get ads(){return !!S?.ad},
  ad(type,pre,post){return new Promise(ok=>{if(!S?.ad)return ok(false);let done=false;const fin=r=>{if(done)return;done=true;post?.();ok(r)};try{S.ad.requestAd(type,{adStarted:()=>pre?.(),adFinished:()=>fin(true),adError:()=>fin(false)})}catch{fin(false)}})}};
