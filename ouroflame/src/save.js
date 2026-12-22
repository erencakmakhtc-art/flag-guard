const K='skyfang';export const load=()=>{try{return JSON.parse(localStorage.getItem(K))||{}}catch{return{}}};export const save=o=>{try{localStorage.setItem(K,JSON.stringify(o))}catch{}};
