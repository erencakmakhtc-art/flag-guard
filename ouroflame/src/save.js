import {platform} from './platform.js';const K='skyfang';export const load=()=>{try{return JSON.parse(platform.get(K))||{}}catch{return{}}};export const save=o=>platform.set(K,JSON.stringify(o));
