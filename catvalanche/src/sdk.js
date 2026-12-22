// CrazyGames SDK v3 when the page runs there; everywhere else these calls do nothing.
let sdk=null,playing=false;
export async function initSdk(){
  const on=/crazygames|1001juegos|onlinegame/.test(location.hostname+document.referrer)||/[?&]cg\b/.test(location.search);if(!on)return null;
  try{await new Promise((a,b)=>{const s=document.createElement('script');s.src='https://sdk.crazygames.com/crazygames-sdk-v3.js';s.onload=a;s.onerror=b;document.head.append(s);setTimeout(b,6000)});const S=window.CrazyGames.SDK;await S.init();if(S.environment==='disabled')return null;sdk=S;S.game.loadingStart&&S.game.loadingStart();return S}catch(e){return null}
}
export const loaded=()=>{try{sdk&&sdk.game.loadingStop()}catch(e){}};
export const play=v=>{if(v===playing)return;playing=v;try{sdk&&(v?sdk.game.gameplayStart():sdk.game.gameplayStop())}catch(e){}};
export const happy=()=>{try{sdk&&sdk.game.happytime()}catch(e){}};
export const locale=()=>{try{return sdk&&sdk.user.systemInfo.locale||sdk&&sdk.user.systemInfo.countryCode&&navigator.language}catch(e){return null}};
export const device=()=>{try{return sdk&&sdk.user.systemInfo.device.type}catch(e){return null}};
let adsOk=null;export async function ads(){if(!sdk)return false;if(adsOk!==null)return adsOk;try{adsOk=!(await sdk.ad.hasAdblock())}catch(e){adsOk=false}return adsOk}
export const ad=(type,hush)=>new Promise(r=>{if(!sdk)return r(false);hush(true);const end=v=>{hush(false);r(v)};try{sdk.ad.requestAd(type,{adStarted(){},adFinished(){end(true)},adError(){adsOk=type==='rewarded'?false:adsOk;end(false)}})}catch(e){end(false)}});
