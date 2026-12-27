'use strict';
const socialKeys=['tg','vk','zen','ok','yt','insta','max','tt'];
const shopKeys=['ozon','wild','yaMarket','mega','commerce'];
const brandDetails=[
 {mseo:'wy',reviews:'wh'},
 {mseo:'ut',landing:'gep',reviews:'ut',loyalty:'gloy'},
 {promo:'choice',webstore:'dr',blog:'blog',podcasts:'podcast',video:'video',partner:'partner',sales:'partner',reviews:'ratings',mail:'dmail',loyalty:'discount'}
];
function presence(profile){
 const result={...brandDetails[profile]},column=[1,3,4][profile];
 for(const [keys,topic] of [[socialKeys,'social'],[shopKeys,'sales']]){
  keys.forEach((key,i)=>{
   const ref=platformRows[topic][i][column];
   if(ref)result[key]=ref.split(/[:|]/)[0]
  })
 }
 const pharmacies=platformRows.sales.slice(shopKeys.length).filter(r=>r[column]);
 if(pharmacies.length)result.apteka=pharmacies[0][column];
 return result
}
// Milestones are cumulative. The two applications for shops are work, not new outlets.
const rollout={
 orm:1,serm:1,landing:2,tg:2,vk:2,ok:2,zen:2,articles:2,video:3,
 demand:2,web:2,sales:3,infl:3,doctors:3
};
function stateForSky(){
 if(!skyPage())return null;
 if(page===0)return focusBase?Object.fromEntries(toolList.filter(t=>t.offer).map(t=>[t.key,true])):null;
 if(page!==6)return presence(page-1);
 const result=presence(0);
 for(const [id,n] of Object.entries(rollout))if(futureMonth>=n)result[id]=true;
 return result
}
function visitStar(key,hub,tap){
 if(!page||!skyPage())return jumpIn(sectors[hub],tap);
 if(page===6)return explainArea(hub);
 const topic=profileTopic(hub);
 if(!tap&&topic)return compareAll(topic);
 const example=brandHot[page-1]?.[hub];if(!example)return;
 if(tap==='apteka')return compareAll('sales');
 if(tap==='tg'&&page===3)return compareAll('social');
 const source=tap?presence(page-1)[tap]:example[1];
 if(!source||!refs[source])return;
 brandPoint(tap?toolsByKey[tap].name:sectors[hub].title,source);
 if(tap&&dialog.open)history.replaceState(null,'','#'+(page+1)+'/point/'+tap)
}

// World coordinates in the galaxy's rest pose. The same catalogue stays
// mounted while the selected brand and month change its visible lights.
const groups=[
 [0,-.335,-.312, .107,[
  ['mseo','Поиск товаров',-.09,-.028],['yandex','Яндекс',-.06,-.095],['google','Google',.035,-.076],['ai','Поиск с ИИ',.093,-.012]]],
 [1,-.027,-.354,-.113,[
  ['context','Контекстная',-.14,-.01],['target','Таргетированная',-.066,-.076],['display','Медийная',.043,-.063],['retail','На витринах',.105,-.027],['promo','Промопосты',.139,.034]]],
 [2,.302,-.298,.062,[
  ['vk','ВКонтакте',-.13,-.04],['tg','Telegram',-.073,-.107],['insta','Instagram',.02,-.085],['max','MAX',.106,-.128],
  ['yt','YouTube',.137,-.052],['tt','TikTok',.128,.014],['ok','ОК',-.118,.04],['zen','Дзен',.083,.076]]],
 [3,-.17,-.135,-.19,[
  ['pressmedia','Публикации',-.083,-.03],['expert','Эксперты',-.03,-.082],['special','Спецпроекты',.096,-.067]]],
 [4,.117,-.165,.2,[['landing','Сайт бренда',-.078,-.075],['webstore','Интернет-магазин',.087,-.049]]],
 [5,-.36,.015,.07,[['articles','Статьи',-.076,-.073],['blog','Блог',.036,-.104],['video','Видео',.102,-.03],['podcasts','Подкасты',-.099,.024]]],
 [6,-.161,.188,.19,[
  ['ozon','Ozon',-.12,-.043],['wild','Wildberries',-.065,-.101],['yaMarket','Яндекс Маркет',.027,-.069],['mega','Мегамаркет',-.145,.031],['apteka','Аптеки',.105,-.038],['commerce','Магазины',.105,.041]]],
 [7,.16,.154,-.095,[['infl','Блогеры',-.091,-.019],['doctors','Врачи',-.013,-.089],['partner','Партнёрства',.104,-.041]]],
 [8,-.348,.37,-.154,[['nativeapp','Мобильные',-.092,-.069],['miniapp','Мини-приложения',.08,-.061]]],
 [9,-.002,.388,.092,[['demand','Спрос',-.124,-.026],['web','Трафик',-.014,-.092],['sales','Продажи',.117,-.06]]],
 [10,.326,.347,-.083,[['orm','ORM',-.112,-.052],['serm','SERM',.011,-.1],['reviews','Отзывы',.121,-.029]]],
 [11,.353,-.007,.142,[['mail','Рассылки',-.103,-.041],['loyalty','Бонусы',.07,-.074]]]
];
const groupNames=['Поиск и SEO','Реклама','SMM','PR и СМИ','Сайты','Контент','Витрины','Авторы','Приложения','Аналитика','Репутация','Лояльность'];
const chains={yandex:'mseo',max:'insta',tt:'yt',mega:'ozon'};
const chartKeys=groups.flatMap(a=>a[4].map(t=>t[0]));
if(chartKeys.length!==toolList.length||new Set(chartKeys).size!==toolList.length||chartKeys.some(k=>!toolsByKey[k]))throw Error('Проверьте схему');
let skyState='',camera={spin:0,tilt:0,zoom:1,dx:0,dy:0};
let mapW=0,mapH=0,dustW=0,dustH=0,dustTop=0,dpr=1,drawing=false;
const skyIndex=new Map(),svgNS='http://www.w3.org/2000/svg';
function plotSky(){
 const svg=document.createElementNS(svgNS,'svg');svg.classList.add('sky-lines');svg.setAttribute('aria-hidden','true');
 svg.innerHTML='<defs><mask id="cut-labels"><rect width="100%" height="100%" fill="white"/><g id="label-fences" fill="black"></g></mask></defs><g class="rays" mask="url(#cut-labels)"></g><g class="bridges" mask="url(#cut-labels)"></g>';
 atlasNodes.append(svg);
 const rays=$('.rays'),fences=$('#label-fences');
 for(const [hub,x,y,z,tips] of groups){
  const wrap=document.createElement('div');wrap.className='sky-group';wrap.dataset.groupId=hub;
  atlasNodes.append(wrap);
  const place=(key,name,X,Y,Z,tap)=>{
   const btn=document.createElement('button');
   btn.className='node '+(tap?'twig':'hub');btn.dataset.key=key;
   btn.setAttribute('aria-pressed','false');
   if(!tap){btn.dataset.hub=hub;if(profileTopic(hub))btn.dataset.topic=profileTopic(hub)}
   btn.innerHTML=mark+'<span>'+name+'</span>';
   const label=btn.querySelector('span');
   const fence=document.createElementNS(svgNS,'rect');fences.append(fence);
   const item={key,name,hub,btn,tap,lit:false,label,fence,point:[X,Y,Z]};
   if(tap){
    const line=document.createElementNS(svgNS,'line');
    line.classList.add('ray');rays.append(line);item.path=line
   }
   wrap.append(btn);atlasData.push(item);skyIndex.set(key,item);
   bindBeam(item);btn.onclick=e=>{if(e.detail!==0&&performance.now()<suppressClick)return;pinNode(key,e.detail===0)}
  };
  place('hub-'+hub,groupNames[hub],x,y,z,'');
  for(const [j,[id,name,dx,dy]] of tips.entries())place(id,name,x+dx,y+dy,z+.046*Math.sin(hub+j*2),id)
 }
 for(const i of atlasData)if(i.tap)i.origin=skyIndex.get(chains[i.tap]||'hub-'+i.hub);
}
function updateMap(){
 if(!mapPage())return;
 if(!atlasData.length)plotSky();
 const points=stateForSky(),all=points===null;
 const lit=new Set(points?Object.keys(points).map(k=>toolsByKey[k].k):[]);
 const brand=page>0&&page<4;
 const next=[page,focusBase,page===6?futureMonth:0].join(':');
 if(next!==skyState){
  skyState=next;hubMap.classList.toggle('dim',!all);
  for(const item of atlasData){
   const {btn,tap,hub,name,path,label}=item,main=!tap;
   const on=all||(main?lit.has(hub):!!points[tap]);
   const count=page===6&&main&&hub===6?platformCount('sales',1):page===6&&main&&hub===2?platformCount('social',1):
    brand&&main&&profileTopic(hub)?byProfile(profileTopic(hub),page-1):
    (brand&&tap==='apteka'?platformRows.sales.slice(5).filter(row=>!!row[[1,3,4][page-1]]).length:0);
   item.target=brand&&on?(tap?points[tap]:brandHot[page-1]?.[hub]?.[1]):'';
   btn.classList.toggle('lit',on);btn.disabled=!on;
   if(main)btn.parentElement.classList.toggle('included',on);
   if(count&&on)label.dataset.number=count;else delete label.dataset.number;
   btn.setAttribute('aria-label',(main?name:branches[hub].title+', '+toolsByKey[tap].name)+(count&&on?', '+count:''));
   if(path)path.classList.toggle('included',on);
   if(!reduced.matches&&on&&!all&&!item.lit)btn.querySelector('.mark').animate([{opacity:0,transform:'scale(.42)'},{opacity:1,transform:'scale(1.42)',offset:.52},{opacity:1,transform:'scale(1)'}],{duration:540,delay:hub*19,easing:'ease-out'});
   item.lit=on
  }
  const tally=page===6?'<b>3 '+icon('arr')+' '+lit.size+'</b> из 12 направлений':all?'<b>12</b> направлений <i></i> <b>45</b> инструментов':'<b>'+lit.size+'</b> из 12 направлений';
  $('#sky-tally').innerHTML=tally
 }
 refreshMap(true);startDust()
}
function rotatePoint(x,y,z,tr,tilt){
 const cs=Math.cos(tr),sn=Math.sin(tr),ct=Math.cos(tilt),st=Math.sin(tilt);
 const a=x*cs-y*sn,b=x*sn+y*cs;
 return [a,b*ct-z*st,b*st+z*ct]
}
let extent=1;
const compactNames={mseo:'Товары',yaMarket:'Маркет',wild:'WB',target:'Таргет',landing:'Сайт',webstore:'Магазин',partner:'Партнёры',miniapp:'Мини-аппы',promo:'Промопост',vk:'ВК',pressmedia:'СМИ'};
function refreshMap(measure=false){
 if(!mapPage()||!atlasData.length||atlas.hidden)return;
 if(measure){
  mapW=hubMap.clientWidth;mapH=hubMap.clientHeight;
  if(!mapW||!mapH)return;
  dustW=atlas.clientWidth;dustH=atlas.clientHeight;dustTop=hubMap.offsetTop;
  dpr=Math.min(devicePixelRatio||1,2);
  if(dust.width!==Math.round(dpr*dustW)||dust.height!==Math.round(dpr*dustH)){
   dust.width=Math.round(dpr*dustW);dust.height=Math.round(dpr*dustH)
  }
  const compact=mapW<465||mapH<293;
  for(const i of atlasData){
   const name=compact&&compactNames[i.key]||i.name;
   if(i.label.textContent!==name)i.label.textContent=name
  }
  for(const i of atlasData){i.w=i.label.offsetWidth;i.h=i.label.offsetHeight}
 }
 if(!mapW||!mapH)return;
 const {spin,tilt,zoom,dx,dy}=camera;
 const px=mapW*(.5+dx),py=mapH*(.5+dy);
 // Fit the unzoomed projection to the viewport throughout a full orbit.
 // Only intentional zoom and pan may move a star beyond the frame.
 extent=1;
 for(const item of atlasData){
  const [a,b,c]=rotatePoint(...item.point,spin,tilt*.64);
  const s=M.max(.86,1+(c-item.point[2])*.23);
  item.u=a*s;item.v=b*s;item.z=c;
  extent=M.min(extent,.461/(M.abs(item.u)||1e-6),.432/(M.abs(item.v)||1e-6))
 }
 for(const item of atlasData){
  const x=item.x=px+item.u*mapW*extent*zoom,y=item.y=py+item.v*mapH*extent*zoom,c=item.z;
  const btn=item.btn;
  btn.style.transform='translate3d('+x.toFixed(2)+'px,'+y.toFixed(2)+'px,0)';
  btn.style.zIndex=String(20+M.round(c*9)+(item.tap?0:8)+(keyStar(item)?30:0));
  const pad=item.tap?4:9;
  item.clipped=x<pad||x>mapW-pad||y<pad||y>mapH-pad;
  btn.style.visibility=item.clipped?'hidden':''
 }
 for(const i of atlasData)if(i.path){
  const start=i.origin;
  const line=i.path;
  line.setAttribute('x1',start.x);line.setAttribute('y1',start.y);
  line.setAttribute('x2',i.x);line.setAttribute('y2',i.y)
 }
 placeLabels();redrawBridges();paintDust()
}
const majorNames=['tg','ozon','yandex','vk','serm','yt','display','context','insta','target','wild','tt','orm','reviews','apteka','blog','landing','zen'];
function keyStar(i){return i.key===beamKey||i.btn.classList.contains('related-star')}
function placeLabels(){
 const big=immersive&&mapW>=515,small=mapW<510||mapH<390;
 const all=!hubMap.classList.contains('dim'),few=mapW<525||mapH<335;
 const priority=i=>(i.tap?0:1000)+(keyStar(i)?340:i.hub===beamSource?.hub?80:0)+(i.lit?45:0)+(majorNames.includes(i.key)?25-majorNames.indexOf(i.key):0);
 const stack=atlasData.slice().sort((a,b)=>priority(b)-priority(a));
 const busy=atlasData.filter(i=>!i.clipped).map(i=>{const r=i.tap?(small?2:4):(small?5:9);return [i.x-r,i.y-r,i.x+r,i.y+r,i]});
 const margin=small?.85:2.5;
 const cap=big?(mapH<295?23:mapH<400?30:mapW<830?32:45):small?5:few?8:mapW<620?10:15;
 let secondary=0;
 for(const i of stack){
  const {w,h,x,y,tap,btn,label,fence}=i;
  const r=tap?(small?5:8):(small?8:15);
  const prefer=y<mapH*.45?-1:1;
  const candidates=tap?[[0,prefer],[0,-prefer],[x>mapW/2?-1:1,0],[x>mapW/2?1:-1,0],[-1,-1],[1,-1],[-1,1],[1,1]]:[[0,1],[0,-1],[-1,0],[1,0],[-1,1],[1,1],[-1,-1],[1,-1]];
  let box=null;
  const wanted=!i.clipped&&(!tap||(!drawing&&(keyStar(i)||i.hub===beamSource?.hub&&i.lit||i.lit&&(!all||secondary<cap))));
  if(wanted&&i.frozen&&i.frozen[0]===mapW&&i.frozen[1]===mapH&&i.frozen[2]===x&&i.frozen[3]===y)box=i.frozen[4];
  if(wanted&&!box)search:for(const extra of [0,.24,-.24,.46,-.46,...(tap?[]:[1,1.3,1.6])]){
   for(const [ax,ay] of candidates){
    let a=Math.round(x+(ax===0?-w*.5:ax===1?r:-w-r)),b=Math.round(y+(ay===0?-h*.5:ay===1?r:-h-r));
    if(extra){
     if(ax!==0)continue;
     const sign=ay===prefer?1:-1;
     if(extra<1)a+=Math.round(w*extra*sign);
     else{
      a+=Math.round(w*(extra-1)*sign*.63);
      b+=Math.round(h*.58)*ay
     }
    }
    const pad=small?3:6;
    if(ax===0)a=clamp(a,pad,mapW-w-pad);
    if(a<pad||a+w>mapW-pad||b<0||b+h>mapH)continue;
    if(busy.some(([l,t,u,v,pt])=>pt!==i&&a+w+margin>l&&a-margin<u&&b+h+margin>t&&b-margin<v))continue;
    box=[a,b,a+w,b+h];break search
   }
  }
  if(!drawing&&wanted&&!tap&&!box){
   // Find a clear offset near the hub in a very shallow or rotated field.
   let distance=Infinity;
   const ry=small?34:52,rx=small?40:76;
   for(let dy=-ry;dy<=ry;dy+=2)for(let dx=-rx;dx<=rx;dx+=3){
    const dist=dy**2+dx**2;
    if(dist>=distance)continue;
    const a=clamp(Math.round(x+dx-w/2),2,mapW-w-2),b=Math.round(y+dy-h/2);
    if(b<0||b+h>mapH||busy.some(([l,t,u,v])=>a+w>l&&a<u&&b+h>t&&b<v))continue;
    box=[a,b,a+w,b+h];distance=dist
   }
  }
  i.box=box;
  btn.classList.toggle('named',!!box);
  if(box){
   if(tap)secondary++;
   busy.push(box);label.style.transform='translate('+(box[0]-x).toFixed(2)+'px,'+(box[1]-y).toFixed(2)+'px)';
   fence.setAttribute('x',box[0]-1);fence.setAttribute('y',box[1]);fence.setAttribute('width',w+2);fence.setAttribute('height',h)
  }else fence.setAttribute('width',0)
 }
}

// A seeded spiral disk with a thin stellar plane and a thicker core.
// Stars and the annotated channel positions share the same camera.
const rnd=(()=>{let s=220727;return ()=>((s=(s*1664525+1013904223)>>>0)/4294967296)})();
const gauss=()=>rnd()+rnd()+rnd()-1.5;
const colorDust=['#8ebcff','#b7cfff','#557fff','#65a5fb','#cbdfff','#f5e1c4'];
const dustSet=Array.from({length:15480},(_,i)=>{
 const t=rnd(),r=.54*t**1.23;
 const phi=i%2*M.PI+M.log(.04+r)*3.95+gauss()*(.29+.17*t)+(i%5===0?1.09:0);
 const f=gauss()*(.009+r*.07),X=M.cos(phi)*r+f;
 const a=M.sin(phi)*r+gauss()*(.01+.07*r),b=gauss()*(.018+.017*t);
 const Y=.57*a+b,Z=.82*a-.7*b;
 const [x,y,z]=rotatePoint(X,Y,Z,-.46,0);
 return [x,y,z,(.19+rnd()**4*.72)*(1-t*.81),rnd()**3*1.1+.43,i%6]
});
const stellar=Array.from({length:355},()=>[rnd(),rnd(),rnd()*.85+.36,.18+rnd()*.55]);
let lastDust=0,rafSky=0,diskKey='';
const disk=document.createElement('canvas');
function paintDust(t=performance.now()){
 if(!mapPage()||!dustW||!mapH||reader.scrollTop>=stage.offsetHeight*.9)return;
 const screen=dust.getContext('2d'),ctx=disk.getContext('2d');
 screen.setTransform(dpr,0,0,dpr,0,0);screen.clearRect(0,0,dustW,dustH);
 const {spin,tilt,zoom,dx,dy}=camera;
 const cx=mapW*(.5+dx),cy=dustTop+mapH*(.51+dy);
 const unit=Math.min(mapW,mapH*1.17);
 const mag=unit*zoom*extent*(immersive?1.13:1);
 const w=mapW>1150?1.12:1;
 const theta=reduced.matches?0:t*.0014;
 screen.fillStyle='#a5c4ff';
 for(const [x,y,s,a] of stellar){
  screen.globalAlpha=a*(.8+.2*M.sin(theta+x*38.44));
  screen.fillRect(x*dustW,y*dustH,s,s)
 }
 screen.globalAlpha=1;
 const cache=[dust.width,dust.height,mag,spin,tilt,cx,cy,drawing,hubMap.classList.contains('dim')].join(':');
 if(cache!==diskKey){
 diskKey=cache;
 if(disk.width!==dust.width||disk.height!==dust.height){disk.width=dust.width;disk.height=dust.height}
 ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,dustW,dustH);
 ctx.save();ctx.translate(cx,cy);ctx.rotate(spin-.46);ctx.scale(1,M.max(.24,.62-.3*tilt));
 const aura=(size,list)=>{
  const radius=size*mag,g=ctx.createRadialGradient(0,0,0,0,0,radius);
  for(const [v,c] of list)g.addColorStop(v,c);
  ctx.fillStyle=g;ctx.globalAlpha=1;ctx.fillRect(-radius,-radius,2*radius,2*radius)
 };
 aura(.64,[[0,'#3664ff70'],[.24,'#1b43bd45'],[.62,'#1847c21a'],[1,'#12328b00']]);
 aura(.128,[[0,'#fff5eb'],[.035,'#fffaff'],[.1,'#d7e6ffeb'],[.23,'#96bfffbf'],[.58,'#476bfa4c'],[1,'#1560fd00']]);
 ctx.restore();
 const cs=M.cos(spin),sn=M.sin(spin),ct=M.cos(tilt),st=M.sin(tilt);
 const brightness=hubMap.classList.contains('dim')?.61:.82;
 for(let j=0;j<6;j++){
  ctx.fillStyle=colorDust[j];
  for(let n=j;n<(drawing?5100:dustSet.length);n+=6){
   const [x,y,z,a,p]=dustSet[n],u=x*cs-y*sn,v=x*sn+y*cs;
   const X=cx+u*mag,Y=cy+(v*ct-z*st)*mag,s=p*w;
   if(X<0||Y<0||X>dustW||Y>dustH)continue;
   ctx.globalAlpha=M.min(1,brightness*a*(.93+.18*M.sin(n+theta)));
   ctx.fillRect(X,Y,s,s)
  }
 }
 ctx.globalAlpha=1;
 }
 screen.drawImage(disk,0,0,dustW,dustH)
}
function startDust(){
 if(reduced.matches||rafSky||document.hidden||!mapPage())return;
 function draw(t){
  rafSky=0;
  if(!mapPage()||document.hidden||reduced.matches||reader.scrollTop>=stage.offsetHeight*.82)return;
  if(!drawing&&t-lastDust>95){paintDust(t);lastDust=t}
  rafSky=requestAnimationFrame(draw)
 }
 rafSky=requestAnimationFrame(draw)
}
let suppressClick=0,kinetic=0,shiftTime=0;
const clamp=(v,l,h)=>Math.max(l,Math.min(v,h));
function stopSpin(){
 if(kinetic)cancelAnimationFrame(kinetic);
 drawing=false;kinetic=0
}
function moveView(target,animate=true){
 stopSpin();
 const start={...camera},t0=performance.now();
 function step(t){
  const progress=!animate||reduced.matches?1:Math.min(1,(t-t0)/420);
  drawing=progress<1;
  for(const k of Object.keys(target))camera[k]=start[k]+(target[k]-start[k])*(1-(1-progress)**3);
  refreshMap();
  kinetic=drawing?requestAnimationFrame(step):0
 }
 step(t0)
}
function resetView(anim=true){
 camera.spin%=2*M.PI;if(camera.spin>M.PI)camera.spin-=2*M.PI;if(camera.spin< -M.PI)camera.spin+=2*M.PI;
 moveView({spin:0,tilt:0,zoom:1,dx:0,dy:0},anim)
}
function zoomMap(k){
 const zoom=clamp(camera.zoom*k,.74,2.1);
 let dx=0,dy=0;
 const a=beamSource;
 if(a&&zoom>1){
  dx=clamp(camera.dx-(a.x/mapW-.5)*(zoom/camera.zoom-1),-.5,.5);
  dy=clamp(camera.dy-(a.y/mapH-.5)*(zoom/camera.zoom-1),-.5,.5)
 }
 moveView({zoom,dx,dy})
}
function setImmersive(on,write=true){
 if(on===immersive&&!atlas.style.width)return;
 stopSpin();stopReplay();
 if(!pinned)clearBeam();
 const heading=scenes[page].querySelector('h1,h2'),fold=$('#fold-title');
 const from=(on?heading:fold).getBoundingClientRect();
 const before=atlas.offsetWidth;
 if(on)reader.scrollTop=0;
 immersive=on;liveArea='';
 document.body.classList.toggle('immersive',on);
 scenes.forEach(s=>s.inert=on);atlas.style.width='';document.body.classList.remove('pulling');stage.style.removeProperty('--pulling');
 $('#expand-sky span').textContent=on?'Свернуть карту':'Развернуть карту';
 $('#pull').setAttribute('aria-label',on?'Свернуть карту':'Развернуть карту');
 $('#pull').title=on?'Свернуть карту':'Потяните влево';
 $('#open-sky span').textContent=on?'Свернуть':'Галактика';
 if(!on&&!skyPage())releaseNode(false);
 surface();refreshRail();
 if(!reduced.matches&&write&&mapPage()){
  const time=540,curve='cubic-bezier(.16,.76,.24,1)';
  const curr=atlas.offsetWidth;
  if(before&&curr)atlas.animate([{width:before+'px'},{width:curr+'px'}],{duration:time,easing:curve});
  else if(on&&!before)atlas.animate([{transform:'translateX(100%)'},{transform:'none'}],{duration:time,easing:curve});
  const end=(on?fold:heading).getBoundingClientRect();
  const cap=on?fold:heading;
  if(end.width&&from.width&&!pinned){
   const startX=from.left-end.left,startY=from.top-end.top;
   cap.animate([{opacity:.15,transformOrigin:'left top',transform:'translate('+startX+'px,'+startY+'px) scale('+clamp(from.height/end.height,.34,2.6)+')'},{opacity:1,transformOrigin:'left top',transform:'none'}],{duration:time,easing:curve})
  }
 }
 if(write)history.replaceState(null,'',nodeHash())
}
function initDrawer(){
 const tab=$('#peek');
 let start=null;
 tab.onclick=e=>{if(!immersive&&(e.detail===0||performance.now()>=suppressClick))setImmersive(true)};
 tab.onpointerdown=e=>{
  if(e.button!==0||skyPage()||immersive)return;
  tab.setPointerCapture(e.pointerId);
  start={x:e.clientX,id:e.pointerId,offset:0}
 };
 tab.onpointermove=e=>{
  if(e.pointerId!==start?.id)return;
  const w=stage.clientWidth,len=clamp(start.x-e.clientX,0,w);
  if(!document.body.classList.contains('revealing')){
   if(len<5)return;
   document.body.classList.add('revealing');
   setImmersive(true,false)
  }
  start.offset=len;
  atlas.style.transform='translateX('+(w-len)+'px)';
  tab.style.transform='translate(-'+len+'px,-50%)'
 };
 function finish(e){
  if(e.pointerId!==start?.id)return;
  const size=start.offset;start=null;
  if(!document.body.classList.contains('revealing'))return;
  suppressClick=performance.now()+360;
  const before=atlas.style.transform;
  atlas.style.transform='';tab.style.transform='';
  document.body.classList.remove('revealing');
  if(e.type==='pointercancel'||size<Math.min(56,innerWidth*.055))setImmersive(false);
  else{
   history.replaceState(null,'',nodeHash());
   if(!reduced.matches)atlas.animate([{transform:before},{transform:'none'}],{duration:470,easing:'cubic-bezier(.16,.76,.24,1)'})
  }
 }
 tab.onpointerup=finish;tab.onpointercancel=finish;tab.onlostpointercapture=finish
}
function initCamera(){
 initDrawer();
 $('#smaller').onclick=()=>zoomMap(.8);$('#larger').onclick=()=>zoomMap(1.25);
 $('#reset-camera').onclick=()=>resetView();
 $('#expand-sky').onclick=$('#open-sky').onclick=()=>setImmersive(!immersive);
 const grip=$('#pull');
 grip.onclick=e=>{if(e.detail!==0&&performance.now()<suppressClick)return;setImmersive(!immersive)};
 const hold=new Map();
 let drag=null;
 const distance=()=>{let [a,b]=[...hold.values()];return M.hypot(a.x-b.x,a.y-b.y)};
 atlas.addEventListener('pointerdown',e=>{
  if(e.button!==0||e.target.closest('.sky-toolbar'))return;
  const isGrip=!!e.target.closest('#pull');
  if(!isGrip&&!e.target.closest('#map'))return;
  stopSpin();
  hold.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(hold.size===2){
   const [first,second]=[...hold.keys()];atlas.setPointerCapture(first);atlas.setPointerCapture(second);
   drag={mode:'pinch',width:distance(),zoom:camera.zoom,moved:true};drawing=true;return
  }
  drag={mode:isGrip?'pull':'',x:e.clientX,y:e.clientY,srcW:atlas.offsetWidth,spin:camera.spin,tilt:camera.tilt,dx:camera.dx,dy:camera.dy,pointer:e.pointerId,
    start:e.target.closest('.node'),moved:false,wasFull:immersive,pan:e.shiftKey,oldX:e.clientX,last:performance.now(),speed:0};
  if(isGrip)grip.setPointerCapture(e.pointerId)
 });
 atlas.addEventListener('pointermove',e=>{
  if(!drag||!hold.has(e.pointerId))return;
  hold.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(drag.mode==='pinch'){
   if(hold.size===2){camera.zoom=clamp(drag.zoom*distance()/M.max(2,drag.width),.74,2.1);refreshMap()}return
  }
  if(e.pointerId!==drag.pointer)return;
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
  if(!drag.moved&&M.hypot(dx,dy)<6)return;
  if(!drag.moved){
   if(!drag.mode&&e.pointerType==='touch'&&immersive&&camera.zoom<=1&&dy<0&&-dy>2.8*M.abs(dx))drag.mode='read';
   if(!drag.mode)drag.mode=!immersive&&!narrow()&&dx<0&&M.abs(dx)>M.abs(dy)*1.25?'pull':(drag.pan||camera.zoom>1.18)?'pan':'spin';
   drag.moved=true;drawing=true;stopReplay();
   if(!pinned)clearBeam();
   atlas.setPointerCapture(e.pointerId);document.body.classList.add('dragging')
  }
  if(drag.mode==='read')return;
  if(drag.mode==='pull'){
   const wide=stage.clientWidth,base=wide*.5;
   atlas.style.width=clamp(drag.srcW-dx,base,wide)+'px';
   document.body.classList.add('pulling');stage.style.setProperty('--pulling',String(clamp((drag.srcW-dx-base)/base,0,1)))
  }else if(drag.mode==='spin'){
   const now=performance.now();
   camera.spin=drag.spin+dx/M.max(270,mapW)*M.PI*1.7;
   camera.tilt=clamp(drag.tilt-dy/M.max(270,mapH)*2,-.92,.92);
   drag.speed=clamp((e.clientX-drag.oldX)/(now-drag.last||1),-2,2);
   drag.oldX=e.clientX;drag.last=now;refreshMap()
  }else{
   camera.dx=clamp(drag.dx+dx/mapW,-.56,.56);camera.dy=clamp(drag.dy+dy/mapH,-.56,.56);refreshMap()
  }
 });
 function end(e){
  if(!hold.has(e.pointerId))return;
  hold.delete(e.pointerId);
  if(!drag)return;
  const last=drag;drag=null;drawing=false;document.body.classList.remove('dragging');
  if(!last.moved)return;
  suppressClick=performance.now()+360;
  if(last.mode==='read'){
   if(e.type==='pointerup'&&e.clientY-last.y< -Math.min(62,mapH*.18))goDepth(page===6?'table':'more');
   else refreshMap(true)
  }else if(last.mode==='pull'){
   const diff=e.clientX-last.x;
   setImmersive(e.type==='pointercancel'?last.wasFull:last.wasFull?diff<52:diff< -Math.min(60,innerWidth*.055));
  }else if(last.mode==='spin'&&performance.now()-last.last<130&&M.abs(last.speed)>.12&&!reduced.matches){
   moveView({spin:camera.spin+last.speed*.14})
  }else refreshMap(true)
 }
 atlas.addEventListener('pointerup',end);atlas.addEventListener('pointercancel',end);
 window.addEventListener('pointerup',end);window.addEventListener('pointercancel',end);
 atlas.addEventListener('dblclick',e=>{if(e.target.closest('#map')&&!e.target.closest('button'))setImmersive(!immersive)});
 atlas.addEventListener('wheel',e=>{
  if(!immersive||e.ctrlKey||e.deltaY<=0)return;
  if(Math.abs(e.deltaY)>2){e.preventDefault();goDepth(page===6?'table':'more')}
 },{passive:false})
}
