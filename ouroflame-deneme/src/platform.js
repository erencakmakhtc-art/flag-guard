// CrazyGames SDK v3, when its script is on the page. Everywhere else the browser's own storage is used.
let S=null,on=false;const go=f=>{if(S)try{return f(S)}catch{}};
export const platform={cg:false,async init(){const C=window.CrazyGames?.SDK;if(!C)return;this.cg=true;try{await Promise.race([C.init(),new Promise((_,no)=>setTimeout(no,6000))]);if(C.environment==='crazygames'||C.environment==='local')S=C}catch{}go(s=>s.game.loadingStart());const f=o=>this.onMute(!!o?.muteAudio);go(s=>{f(s.game.settings);s.game.addSettingsChangeListener(f)})},onMute(){},
  loaded(){go(s=>s.game.loadingStop())},play(){if(!on){on=true;go(s=>s.game.gameplayStart())}},stop(){if(on){on=false;go(s=>s.game.gameplayStop())}},happy(){go(s=>s.game.happytime())},
  mobile(){const d=go(s=>s.user.systemInfo?.device?.type);return d?d!=='desktop':null},
  locale(){return go(s=>s.user.systemInfo?.locale)||null},
  get(k){try{return S?S.data.getItem(k):localStorage.getItem(k)}catch{return null}},set(k,v){try{S?S.data.setItem(k,v):localStorage.setItem(k,v)}catch{}}};
