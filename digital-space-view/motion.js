'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const M=Math,TAU=M.PI*2, reduced=matchMedia('(prefers-reduced-motion: reduce)');
let seed=39177;
function rnd(){seed=(M.imul(1664525,seed)+1013904223)|0;return (seed>>>0)/4294967296}
const mobile=()=>innerWidth/innerHeight<.91;
let page=0, focusBase=false, active=-1, prevPage=0;
// Shared positions keep the comparison in the same frame of reference.
const channels=[
 ['СМИ',10,12,'Интервью, экспертные колонки и публикации в отраслевых и потребительских изданиях.'],
 ['Авторы',31,5,'Врачи и блогеры знакомят аудиторию с продуктом. У каждой публикации своя ссылка или промокод.'],
 ['Видео',54,12,'Разборы состава и ответы на вопросы в коротких роликах.'],
 ['Соцсети',74,5,'Публикации и обсуждения в сообществах бренда.'],
 ['Telegram',91,15,'Канал бренда помогает связаться с покупателями повторно.'],
 ['Поиск',5,36,'SEO помогает найти товар в Яндексе, Google и внутри маркетплейсов. Для каждой площадки собираем отдельное ядро запросов.'],
 ['Статьи',25,27,'В Дзене и на сайте разбираем вопросы, с которыми покупатель приходит из поиска.'],
 ['Эксперты',45,35,'Приглашаем врачей и профильных авторов разобрать состав. Внешнюю экспертизу согласуем отдельно.'],
 ['Репутация',65,27,'Отслеживаем открытые упоминания бренда и конкурентов. Готовим ответы.'],
 ['Отзывы',85,36,'Что покупатели рассказывают о продукте и какие сомнения возникают у других.'],
 ['Нейросети',13,56,'Проверяем, какие сведения о составе и товарах попадают в ответы ИИ-помощников и какие источники они цитируют.'],
 ['Реклама',34,48,'Контекстная и медийная реклама, продвижение в соцсетях и на маркетплейсах. Бюджет размещений согласуем отдельно.'],
 ['Сайт',53,54,'На одной странице собираем состав, документы, ответы и ссылки на продавцов.'],
 ['Вопросы',73,48,'Ответы помогают проверить информацию об упаковке и составе до покупки.'],
 ['Маркетплейсы',91,58,'Аудит и оформление карточек, проверка позиций в поиске и заказов.'],
 ['Рассылки',6,78,'Рассылки по электронной почте и в мессенджерах напоминают подписчикам о товаре и специальных предложениях.'],
 ['Партнёры',25,71,'Совместные проекты и привлечение новых партнёров через интернет.'],
 ['Аналитика',44,79,'Метки на ссылках, веб-аналитика и отчёты продавцов помогают сопоставить стоимость трафика с продажами и прибылью на заказ.'],
 ['Интернет-магазины',66,70,'Собственная витрина или размещение у онлайн-продавца.'],
 ['Онлайн-аптеки',85,84,'Поиск товара и оформление заказа в интернет-аптеке.'],
 ['Приложения',17,94,'Мобильный сервис для связи с покупателем и повторного заказа.'],
 ['Лояльность',37,96,'Купоны, бонусы и другие поводы вернуться за покупкой.'],
 ['Обратная связь',60,93,'Прямой контакт с брендом для вопросов и обращений.']
];
const first=[1,2,3,4,5,6,7,8,9,12,13,14,17,18];
// Only public evidence activates a channel in a brand view.
const lit=[first,[5,9,13,14],[4,5,7,9,12,14,18,19,21,22],[1,2,3,4,5,6,7,9,11,12,14,15,16,17,18,21,22]];
const edges=[[0,1],[0,5],[0,6],[1,6],[1,2],[1,7],[2,3],[2,7],[2,8],[3,4],[3,8],[4,9],[4,8],[5,6],[5,10],[5,11],[6,7],[6,11],[7,11],[7,12],[7,8],[8,9],[8,13],[9,13],[9,14],[10,11],[10,15],[10,16],[11,12],[11,16],[11,17],[12,13],[12,18],[12,17],[13,14],[13,18],[14,18],[14,19],[15,16],[15,20],[16,17],[16,20],[17,18],[17,21],[17,22],[18,19],[18,22],[20,21],[21,22]];
const routes=[[[5,6,1,2,3,4,8,9,13,14,18,12,17],[5,12,13],[1,7,12]],[[5,14,9,13]],[[5,12,14,9],[7,12,18,19],[12,4,21,22,12]],[[1,2,3,4,9,14,18,22,21,15,16,17,18],[5,6,7,12,14],[1,6,11,12,17],[2,7],[4,12],[16,21],[4,14],[7,11]]];
const labels=channels.map(([t,x,y],i)=>{
 const btn=document.createElement('button');btn.className='node';btn.innerHTML='<span>'+t+'</span>';btn.setAttribute('aria-label',t);
 $('#nodes').append(btn);btn.onpointerenter=()=>active=i;btn.onpointerleave=()=>active=-1;btn.onfocus=()=>active=i;btn.onblur=()=>active=-1;
 btn.onclick=()=>channelDetail(i);
 return {btn,x:x/100-.5,y:y/100-.5,z:(rnd()-.5)*.24};
});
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
 canvasFit(stars,W,H,M.min(devicePixelRatio,1.8));resizeMap();
 if(page===4)drawDemand();paint(performance.now());
}
function resizeMap(){
 w=$('#map').clientWidth;h=$('#map').clientHeight;
 canvasFit(lines,w+150,h+150,M.min(2,M.max(1,devicePixelRatio*scale*1.33)));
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
 lines.clearRect(0,0,w+150,h+150);lines.save();lines.translate(75,75);
 let compact=mobile(),base=page==0,dim=base&&focusBase;
 let theta=still?0:(M.sin(t*.86)*.029+px*.078+pulse*.20),tilt=still?0:M.sin(t*.66)*.027-py*.05+pulse*.09;
 let S=M.sin(theta),C=M.cos(theta),P=M.sin(tilt),Q=M.cos(tilt);
 let pts=labels.map(({btn,x,y,z},i)=>{
  if(compact){x=(([11,37,62,88][i%4])+(i<20?1.4*M.cos(i*2):5))/100-.5;y=(5+M.floor(i/4)*17.3+(base?3:1.55)*M.sin(5*i))/100-.5}
  let rx=x*C-z*S,rz=x*S+z*C,ry=y*Q-rz*P,dep=rz*Q+y*P,ratio=1/(1+dep*.20);
  let u=(rx*ratio+.5)*w,v=(ry*ratio+.5)*h;
  btn.style.transform='translate3d('+u.toFixed(2)+'px,'+v.toFixed(2)+'px,0)';
  return [u,v,lit[page].includes(i),ratio];
 });
 function edge(a,b,color,width,dots,glide){
  let [x,y]=pts[a],[X,Y]=pts[b];lines.strokeStyle=color;lines.lineWidth=width;lines.beginPath();lines.moveTo(x,y);lines.lineTo(X,Y);lines.stroke();
  if(dots)for(let k=1;k<=2;k++){let j=.24*k+.1*M.sin(k*a+b);lines.fillStyle='#a5c1f982';lines.beginPath();lines.arc(x+(X-x)*j,y+(Y-y)*j,compact?.65:1.55,0,TAU);lines.fill()}
  if(glide&&!still){let k=(t*.9+.29*a+.45*b)%1;lines.drawImage(pearl,x+(X-x)*k-6,y+(Y-y)*k-6,12,12)}
 }
 lines.globalAlpha=.95-pulse*.52;
 for(let [a,b] of edges)edge(a,b,base&&!dim?'#a1beff57':'#829ce923',compact?.58:1.1,base&&!dim,false);
 for(let path of routes[page]) for(let j=1;j<path.length;j++)edge(path[j-1],path[j],base?'#70a4ffca':'#8cb9ffcd',compact?1.05:1.85,false,true);
 if(active>=0)for(let [a,b] of edges)if(a==active||b==active)edge(a,b,'#d7eaff99',1.45,false,false);
 pts.forEach(([x,y,on,r],i)=>{
  let hover=i===active,big=hover||on,sz=(compact?.52:1)*(hover?66:(on?44:base&&!dim?23:9))*r;
  let alpha=hover?1:on?.98:base&&!dim?.85:.22;
  if(on||hover){lines.strokeStyle=hover?'#fff':'#9cc8ff9c';lines.lineWidth=1;lines.beginPath();lines.arc(x,y,(compact?6:11)*(hover?1.3:1),0,TAU);lines.stroke()}
  flare(lines,x,y,sz*(1+.07*M.sin(t*5+i)),on?light:pearl,alpha);
  if(big)flare(lines,x,y,sz*.64,pearl,1);
 });
 lines.restore();
}
function reflectMap(){
 $('#map').hidden=page>3;
 labels.forEach(({btn},i)=>{let l=(lit[page]||[]).includes(i);btn.classList.toggle('lit',l);btn.tabIndex=page===0||l?0:-1;btn.disabled=page!==0&&!l});
 $('#map').classList.toggle('dim',focusBase&&page===0);
 born=performance.now();skyshift=(skyshift+.23)%1.79;active=-1;
}
let orbits=[],lastCloud=-999;
// The area of each sphere is proportional to the query frequency.
function drawDemand(){
 orbits=[];
 const box=$('#clouds'),width=box.clientWidth,height=box.clientHeight;
 canvasFit(points,width,height,1.65);
 let small=mobile();const xs=small?[.22,.72,.22,.72]:[.15,.443,.682,.897];
 let nums=examplesQ.map(q=>allQueries.find(a=>a[0]===q)[1]),R=M.min(width*(small?.19:.134),height*(small?.15:.345));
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
function loop(t){if(!document.hidden&&!reduced.matches&&!$('#modal').open&&t-stamp>25){paint(t);stamp=t}requestAnimationFrame(loop)}
window.addEventListener('pointermove',ev=>{mx=ev.clientX/innerWidth-.5;my=ev.clientY/innerHeight-.5});
addEventListener('resize',fit);reduced.addEventListener('change',fit);
requestAnimationFrame(loop);
