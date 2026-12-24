// Poki package only: gives the game's portal layer (src/portal.js) the shape it knows, with Poki's SDK behind it.
(()=>{const P=window.PokiSDK;window.FT_PORTAL=1;window.FT_ADS=1;if(!P)return;
const call=f=>{try{P[f]()}catch{}};let live=false,want=false,seen=false,ad=false;
// play is reported from the player's first touch of the game on, never twice in a row and never during an ad
const sync=()=>{const on=want&&seen&&!ad;if(on===live)return;live=on;call(on?'gameplayStart':'gameplayStop')};
const first=()=>{seen=true;sync()};for(const e of['pointerdown','keydown','touchstart'])addEventListener(e,first,{once:true,capture:true});
addEventListener('keydown',e=>{if(['ArrowDown','ArrowUp',' '].includes(e.key)&&e.target.tagName!=='INPUT')e.preventDefault()});
addEventListener('wheel',e=>{if(!e.target.closest?.('.lst,.box'))e.preventDefault()},{passive:false});
window.CrazyGames={SDK:{environment:'poki',init:()=>P.init().catch(()=>{}),
 game:{loadingStart(){},loadingStop(){call('gameLoadingFinished')},gameplayStart(){want=true;sync()},gameplayStop(){want=false;sync()},happytime(){}},
 ad:{requestAd(k,c){ad=true;sync();const end=ok=>{ad=false;ok?c.adFinished():c.adError();sync()};try{(k==='rewarded'?P.rewardedBreak({size:'medium',onStart:()=>c.adStarted()}):P.commercialBreak(()=>c.adStarted()).then(()=>true)).then(end,()=>end(false))}catch{end(false)}}}}}})();
