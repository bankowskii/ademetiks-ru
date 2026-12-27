'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const M=Math, reduced=matchMedia('(prefers-reduced-motion: reduce)');
const mobile=()=>innerWidth/innerHeight<.91;
let page=0, focusBase=false, prevPage=0;
function fit(){
 const portrait=mobile(),W=innerWidth,H=innerHeight;
 const scale=portrait?M.min(W/420,H/815):M.min(W/1600,H/900);
 $('#deck').style.setProperty('--s',scale);
 document.body.classList.toggle('phone',portrait);
 if(!viewState&&mapPage())syncSky();
}
// Circle areas, not diameters, follow the four Wordstat frequencies.
function sizeVolumes(){
 const values=examplesQ.map(frequency);
 $('.volumes').innerHTML=values.map((n,i)=>'<div><i style="--diameter:'+M.sqrt(n/values[0])+';--delay:'+(i*75)+'ms"></i></div>').join('');
}
function startMotion(){
 addEventListener('resize',fit);
 addEventListener('pageshow',fit);
 reduced.addEventListener('change',fit);
}
