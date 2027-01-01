// Portal layer: CrazyGames SDK v3 when its script is on the page, plain browser otherwise.
let S=null,env='none',playing=false;const mem={};
// `page`: this copy is made for the portal (its own fullscreen button, no ads before full launch); set by build/crazygames.sh
export const portal={page:!!window.FT_PORTAL,on:false,muted:false,onMute:()=>{},device:null,locale:null,
  async init(){const C=window.CrazyGames;if(!C?.SDK)return;try{/* a portal script that never answers must not keep the game shut */await Promise.race([C.SDK.init(),new Promise((_,x)=>setTimeout(()=>x(Error('sdk timeout')),9000))]);env=C.SDK.environment;if(env==='disabled')return;S=C.SDK;this.on=this.page=true;const i=S.user?.systemInfo;if(i){this.device=i.device?.type||null;this.locale=i.locale||null}const g=()=>{this.muted=!!S.game.settings?.muteAudio;this.onMute(this.muted)};g();S.game.addSettingsChangeListener?.(g)}catch(e){console.warn('portal',e)}},
  get(k){try{return S?.data?S.data.getItem(k):localStorage.getItem(k)}catch{return mem[k]??null}},
  set(k,v){try{S?.data?S.data.setItem(k,v):localStorage.setItem(k,v)}catch{mem[k]=v}},
  loadStart(){try{S?.game.loadingStart()}catch{}},loadStop(){try{S?.game.loadingStop()}catch{}},
  start(){if(playing)return;playing=true;try{S?.game.gameplayStart()}catch{}},stop(){if(!playing)return;playing=false;try{S?.game.gameplayStop()}catch{}},
  // how far he has come, and where he is: only for the portal's own statistics
  done(n){try{S?.game.reportGameCompletedPercentage?.(n)}catch{}},
  happy(){try{S?.game.happytime()}catch{}},
  get ads(){return !!S?.ad&&!!window.FT_ADS},
  ad(type,pre,post){return new Promise(ok=>{if(!S?.ad)return ok(false);let done=false,on=false;const fin=r=>{if(done)return;done=true;post?.();ok(r)};/* no answer at all must not lock the buttons */setTimeout(()=>{if(!on)fin(false)},8000);try{S.ad.requestAd(type,{adStarted:()=>{if(done)return;on=true;pre?.()},adFinished:()=>fin(true),adError:()=>fin(false)})}catch{fin(false)}})}};
