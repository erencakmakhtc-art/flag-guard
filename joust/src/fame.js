// How famous he is: everybody who lives in a place he has won becomes his fan, the more the more stars he took there, and every match brings some who liked what they saw.
import {PLACES} from './cup.js';
export const fansOf=i=>Math.round(800*Math.pow(1.2,Math.min(i,42))/50)*50;
// how much of a place one, two and three stars bring
export const SHARE=[0,.7,.85,1];
// what fame brings into the matches, and after which place (won with a single star) it is his: yellow flags on the stands, fans who fight with him, corn thrown in, his statue, hearts that heal, rockets, a mount of gold
const AT=[[1,'flags'],[3,'men'],[5,'corn'],[7,'statue'],[10,'men'],[13,'song'],[17,'men'],[21,'fire'],[25,'men'],[30,'gold']];
export const LEVELS=(()=>{const L=[{n:0,r:null}];for(const[p,r]of AT){let n=0;for(let i=0;i<p;i++)n+=fansOf(i)*SHARE[1];L.push({n:Math.round(n/50)*50,r})}return L})();
export const WORLD=(()=>{let n=0;for(let i=0;i<PLACES;i++)n+=fansOf(i);return n})();
const TOP=LEVELS.length-1,next=l=>l<TOP?LEVELS[l+1].n:Math.round(LEVELS[TOP].n*Math.pow(1.22,l-TOP+1)/1000)*1000;
// l: his level, x fans since it began, n fans until the next one; r: what the next one brings
export const levelOf=f=>{let l=0;while(l<400&&f>=next(l))l++;const a=l?next(l-1):0;return{l,x:f-a,n:next(l)-a,at:next(l),r:l<TOP?LEVELS[l+1].r:'coin'}};
// everything he has by now
export const perks=f=>{const l=Math.min(TOP,levelOf(f).l),P={l,men:0};for(let i=1;i<=l;i++){const r=LEVELS[i].r;if(r==='men')P.men++;else P[r]=1}return P};
