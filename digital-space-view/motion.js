'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const M=Math, reduced=matchMedia('(prefers-reduced-motion: reduce)');
const mobile=()=>innerWidth<710||innerHeight<480, narrow=()=>innerWidth<=690&&innerWidth<innerHeight;
const reader=$('#reader'),stage=$('#stage'),atlas=$('#atlas'),dust=$('#dust');
let page=0,focusBase=false,prevPage=0,immersive=false,liveArea='',introShown=false;
const widePhone=matchMedia('(orientation:portrait) and (max-width: 700px), (pointer:coarse) and (orientation:portrait) and (max-width: 1024px)');
function checkOrientation(){
 const gate=$('#turn'),visible=widePhone.matches&&!introShown;
 const restore=!visible&&!gate.hidden&&liveArea&&!dialog.open;
 gate.hidden=!visible;
 $('#deck').inert=visible;
 if(visible)$('#stay').focus({preventScroll:true});
 if(restore)goDepth(liveArea,true)
}
$('#stay').onclick=()=>{introShown=true;checkOrientation();fit()};
function fit(){
 document.body.classList.toggle('phone',narrow());
 checkOrientation();
 if(mapPage())refreshMap(true)
}
function startMotion(){
 addEventListener('resize',fit);
 addEventListener('pageshow',fit);
 widePhone.addEventListener('change',checkOrientation);
 reduced.addEventListener('change',fit);
 new ResizeObserver(()=>{if(mapPage())refreshMap(true)}).observe($('#map'));
 document.fonts.ready.then(fit);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)startDust()});
 initCamera();fit()
}
