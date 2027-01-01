// The powers you pick from on the way: name and how often each can grow. Two are offered at a time.
import {pick} from './lib.js';
export const POW={fire:5,reach:3,breath:4,hide:5,wing:3,stars:3,mana:2,leech:3,blast:3,mate:3,siege:4,wise:3};
let was=[];
// the first choice is always the same two, because both can be seen at once; after that two that were not just offered
export function offer(pw,ask,n=1){const L=Object.keys(POW).filter(k=>(pw[k]||0)<POW[k]);if(ask)return L.length>0;if(!L.length)return null;if(!n){was=['reach','stars'];return was}let M=L.filter(k=>!was.includes(k));if(M.length<2)M=L;const a=pick(M),R=M.filter(k=>k!==a);was=R.length?[a,pick(R)]:[a];return was}
const S=(d,x='')=>`<svg viewBox="0 0 48 48" aria-hidden="true"><path d="${d}"/>${x}</svg>`;
export const ICON={
 siege:S('M6 44V20H4v-9h5v4h5v-4h6v4h0v5h-2v24zM30 44l3-17-7 4 3-12-6-3 9-4 1-9 6 7 8-1-4 8 4 7-7-2 3 8-4 0z'),
 wise:S('M24 2l6 13 14 1-10 9 4 14-14-8-14 8 4-14L4 16l14-1zM14 42h20v4H14z'),
 fire:S('M25 3c2 9 13 14 13 26a14 14 0 0 1-28 0c0-6 3-10 6-13 .5 4 2 6 4 7-1-8 0-14 5-20zM24 41a6.500 6.500 0 0 0 6.500-6.500c0-4-3.500-6-4.700-9.500-3.800 2.500-8.300 5.300-8.300 10A6.300 6.300 0 0 0 24 41z'),
 reach:S('M1 15h11v4H1zM1 30h11v4H1zM4 22.500h11v4H4z',`<path transform="translate(54 2) rotate(90) scale(.92)" d="M25 3c2 9 13 14 13 26a14 14 0 0 1-28 0c0-6 3-10 6-13 .5 4 2 6 4 7-1-8 0-14 5-20zM24 41a6.500 6.500 0 0 0 6.500-6.500c0-4-3.500-6-4.700-9.500-3.800 2.500-8.300 5.300-8.300 10A6.300 6.300 0 0 0 24 41z"/>`),
 breath:S('M24 3a21 21 0 1 0 0 42 21 21 0 0 0 0-42zm0 6a15 15 0 0 1 0 30V9z'),
 hide:S('M24 3l18 6v13c0 11-7 19-18 23C13 41 6 33 6 22V9zm0 9l-9 7 9 6 9-6zm-9 13v5l9 7 9-7v-5l-9 6z'),
 wing:S('M2 36C7 17 21 6 46 6c-4 6-8 9-13 10.500 3 .4 5 .2 7.600-.4-3.600 6-8 8.600-14 9.400 2.400.8 4 1 6.400.8C26 37 16 36 2 36z'),
 stars:S('M17 5l4.500 13L35 19 24 27l4 14-11-8-11 8 4-14L-1 19l13.500-1zM38 3l2 6 6 .4-5 3.800 2 6-5-3.600-5 3.600 2-6-5-3.800 6-.4z'),
 mana:S('M24 2l12 15-12 29L12 17zm0 8l-5 7.500L24 32l5-14.500z'),
 leech:S('M24 44C9 33 3 26 3 17A11 11 0 0 1 24 12a11 11 0 0 1 21 5c0 9-6 16-21 27zM21 17v6h-6v5h6v6h6v-6h6v-5h-6v-6z'),
 blast:S('M24 1l5 12 11-7-4 12 12 3-11 6 7 11-13-3-1 13-7-11-9 9 0-13-13 1 9-9L1 16l13-1L11 3l9 8z'),
 mate:S('M4 14c7-1 12 1 16 6l4-7 4 7c4-5 9-7 16-6-3 2-4 4-4.500 7-5-.5-8 1-10.500 5L24 41l-5-15c-2.500-4-5.500-5.500-10.500-5C8 18 7 16 4 14z','<circle cx="24" cy="6" r="4.500"/>')};
