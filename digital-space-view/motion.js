'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const M=Math,TAU=M.PI*2, reduced=matchMedia('(prefers-reduced-motion: reduce)');
let seed=39177;
function rnd(){seed=(M.imul(1664525,seed)+1013904223)|0;return (seed>>>0)/4294967296}
const mobile=()=>innerWidth/innerHeight<.91;
let page=0, focusBase=false, active=-1, prevPage=0;
let W=0,H=0,w=0,h=0,scale=1,px=0,py=0,mx=0,my=0,born=-900,skyshift=0;
const stars=$('#stars').getContext('2d'),lines=$('#lines').getContext('2d'),points=$('#points').getContext('2d');
const dust=Array.from({length:5800},(_,i)=>({x:rnd()*2-1,y:rnd()*2-1,z:.27+rnd()*1.7,r:rnd()**5*1.35+.24,ph:rnd()*TAU,hot:i%13==0}));
function canvasFit(ctx,a,b,d){
 let c=ctx.canvas;c.width=M.max(1,M.round(a*d));c.height=M.max(1,M.round(b*d));ctx.setTransform(d,0,0,d,0,0);
}
function fit(){
 W=innerWidth;H=innerHeight;let portrait=mobile();scale=portrait?M.min(W/420,H/815):M.min(W/1600,H/900);
 $('#deck').style.setProperty('--s',scale);
 document.body.classList.toggle('phone',portrait);
 if(page<4&&typeof hubMap!=="undefined"&&lastPoint!==Number(portrait)+1){lastPoint=Number(portrait)+1;seedSky()}
 canvasFit(stars,W,H,M.min(devicePixelRatio,1.8));resizeMap();
 if(page===4)drawDemand();paint(performance.now());
}
function resizeMap(){
 w=$('#map').clientWidth;h=$('#map').clientHeight;
 canvasFit(lines,w,h,M.min(2,M.max(1,devicePixelRatio*scale*1.33)));
}
function halo(rgb){
 let img=document.createElement('canvas');img.width=img.height=192;
 let c=img.getContext('2d'),g=c.createRadialGradient(96,96,0,96,96,96);
 for(let [r,a] of [[0,1],[.045,.95],[.10,.62],[.19,.33],[.4,.11],[.76,.03],[1,0]])g.addColorStop(r,'rgba('+rgb+','+a+')');
 c.fillStyle=g;c.fillRect(0,0,192,192);return img
}
const light=halo('68,113,255'),pearl=halo('190,219,255'),gold=halo('255,195,102');
function flare(c,x,y,size,kind,alpha){
 c.globalAlpha=alpha;c.drawImage(kind,x-size,y-size,size*2,size*2);
 c.fillStyle='#fff';c.beginPath();c.arc(x,y,size*.059,0,TAU);c.fill();
 c.beginPath();let d=size*.47,t=size*.024;
 c.moveTo(x,y-d);c.lineTo(x+t,y-t);c.lineTo(x+d*.8,y);c.lineTo(x+t,y+t);c.lineTo(x,y+d);c.lineTo(x-t,y+t);c.lineTo(x-d*.8,y);c.lineTo(x-t,y-t);c.fill()
}
let stamp=0;
function paint(time){
 let still=reduced.matches,t=still?0:time*.00024, f=still?1:M.min(1,(time-born)/1100),pulse=M.sin(f*M.PI);
 px+=(mx-px)*.055;py+=(my-py)*.055;
 if(still)px=py=0;
 if(page>4)return;
 stars.clearRect(0,0,W,H);
 const angle=M.sin(t*.23)*.042+px*.016+pulse*.052,ca=M.cos(angle),sa=M.sin(angle),sp=page<5?1:.5;
 stars.fillStyle='#d9e7ff';
 for(let i=0;i<dust.length;i++){
  const p=dust[i],z=.24+(p.z+1.79-(skyshift+(1-(1-f)**3)*.23+t*.024)%1.79)%1.79;
  const x=(p.x*ca-p.y*sa)*W+px*21,y=(p.y*ca+p.x*sa)*H+py*18;
  let X=x/z+W/2,Y=y/z+H/2;
  if(X<0||Y<0||X>W||Y>H)continue;
  let r=M.min(3,p.r/z)*M.max(.73,W/1750),a=(.6+.24*M.sin(p.ph+t*3))*sp*M.min(1,(z-.24)*3.7,(2.03-z)*4);
  if(i%91===0)flare(stars,X,Y,7+r*3,p.hot?gold:pearl,a*.86);
  else {stars.globalAlpha=M.max(.05,a*M.min(.95,r*1.1));stars.fillRect(X,Y,r,r)}
 }
 stars.globalAlpha=1;
 if(page===4){spinClouds(time);return}
 if(page>3)return;
 drawAtlas(time);
}
let orbits=[],lastCloud=-999;
// The area of each sphere is proportional to the query frequency.
function drawDemand(){
 orbits=[];
 const box=$('#clouds'),width=box.clientWidth,height=box.clientHeight;
 canvasFit(points,width,height,1.65);
 let small=mobile();const xs=small?[.22,.72,.22,.72]:[.15,.443,.682,.897];
 let nums=examplesQ.map(q=>allQueries.find(a=>a[0]===q)[1]),R=M.min(width*(small?.19:.134),height*(small?.147:.322));
 nums.forEach((value,i)=>{
 let x=width*xs[i],y=height*(small?(i<2?.18:.68):.391),rad=M.sqrt(value/nums[0])*R;
 let hue=i===3?gold:light;
 orbits.push({x,y,rad,count:value,color:hue});
 })
 lastCloud=-999;
}
function spinClouds(t){
 if(!reduced.matches&&t-lastCloud<30)return;lastCloud=t;
 const c=points,box=$('#clouds'),width=box.clientWidth,height=box.clientHeight;
 let f=reduced.matches?1:M.max(0,M.min(1,(t-born)/1350));
 c.clearRect(0,0,width,height);
 let v=1-(1-f)**3;
 orbits.forEach(({x,y,rad,count,color},i)=>{
  let r=rad*(.66+.34*v);let a=t*.00011+1.6*v,co=M.cos(a),si=M.sin(a);
  c.save();c.translate(x,y);c.globalAlpha=.72;c.drawImage(color,-r*1.8,-r*1.8,r*3.6,r*3.6);
  c.strokeStyle=i===3?'#ffe9b2':'#a2c5ffbb';c.lineWidth=.85;c.beginPath();c.arc(0,0,r,0,TAU);c.stroke();
  if(!orbits[i].dots){let cloud=[];
   for(let j=0;j<count/10;j++){let q=rnd()*TAU,z=2*rnd()-1,rr=M.sqrt(1-z*z)*(.32+.68*rnd()**.33);
    cloud.push([M.cos(q)*rr,M.sin(q)*rr,z,rnd()])}
   orbits[i].dots=cloud
  }
  let dotScale=M.min(1,width/910+.22);
  for(let [X,Y,Z,k] of orbits[i].dots){
   let u=X*co+Z*si,l=Z*co-X*si;
   let d=(.58+1.43*k)*dotScale;
   c.globalAlpha=.46+.25*l+.25*k;c.fillStyle=k>.82?'white':i===3?'#ffc061':'#85b9ff';c.fillRect(u*r,Y*r,d,d)
  }
  flare(c,0,0,M.max(9,r*.33),i==3?gold:pearl,.92);c.restore();
 })
}
function startMotion(){
 let scheduled=false;
 function wake(){
   if(scheduled||document.hidden||reduced.matches||page>4||$('#modal').open)return;
   scheduled=true;requestAnimationFrame(step);
 }
 function step(time){
   scheduled=false;
   if(document.hidden||reduced.matches||page>4||$('#modal').open)return;
   if(time-stamp>25){paint(time);stamp=time}
   wake();
 }
 window.addEventListener('pointermove',ev=>{mx=ev.clientX/innerWidth-.5;my=ev.clientY/innerHeight-.5});
 addEventListener('resize',fit);
 addEventListener('pageshow',wake);
 document.addEventListener('visibilitychange',wake);
 reduced.addEventListener('change',()=>{fit();wake()});
 $('#modal').addEventListener('close',wake);
 document.addEventListener('page-shown',wake);
 wake()
}
