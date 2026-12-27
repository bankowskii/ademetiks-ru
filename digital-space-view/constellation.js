'use strict';
// A single measured layout stays on screen as the brand changes.
// The extra height of a taller window separates rows without stretching the type.
const skyChart=[
 [0,182,155,[
  ['mseo','Поиск товаров',101,111,'n'],['google','Google',248,101,'n'],['ai','Поиск с ИИ',305,164,'n'],['yandex','Яндекс',76,207]]],
 [1,522,160,[
  ['context','Контекстная',404,116,'n'],['target','Таргетированная',576,104,'n'],['display','Медийная',398,213],['retail','На витринах',679,149,'n'],['promo','Промопосты',670,179]]],
 [2,976,162,[
  ['vk','ВКонтакте',810,113,'n'],['tg','Telegram',937,98,'n'],['insta','Instagram',1072,104,'n'],['max','MAX',1189,119,'n'],
  ['ok','ОК',807,183,'w'],['zen','Дзен',878,222],['yt','YouTube',1112,184],['tt','TikTok',1198,153,'e']]],
 [3,1403,165,[
  ['pressmedia','Публикации',1323,101,'n'],['expert','Эксперты',1494,124,'n'],['special','Спецпроекты',1492,216]]],
 [4,246,331,[
  ['landing','Сайт бренда',85,309,'n'],['webstore','Интернет-магазин',438,304,'n']]],
 [5,1323,339,[
  ['articles','Статьи',1127,299,'n'],['blog','Блог',1454,308,'n'],['video','Видео',1136,352],['podcasts','Подкасты',1503,385]]],
 [6,255,531,[
  ['ozon','Ozon',83,453,'n'],['wild','Wildberries',225,449,'n'],['yaMarket','Яндекс Маркет',409,440,'n'],
  ['mega','Мегамаркет',96,563],['apteka','Аптеки',421,536],['commerce','Магазины',489,485]]],
 [7,1323,529,[
  ['infl','Блогеры',1169,472,'n'],['doctors','Врачи',1496,486,'n'],['partner','Партнёрства',1112,538]]],
 [8,178,708,[
  ['nativeapp','Мобильные',100,669,'n'],['miniapp','Мини-приложения',295,697,'n']]],
 [9,536,712,[
  ['demand','Спрос',456,661,'n'],['web','Трафик',674,659,'n'],['sales','Продажи',687,722]]],
 [10,992,708,[
  ['orm','ORM',864,654,'n'],['serm','SERM',1137,653,'n'],['reviews','Отзывы',815,714]]],
 [11,1382,713,[
  ['mail','Рассылки',1274,659,'n'],['loyalty','Бонусы',1493,677,'n']]]
];
// The remaining mobile labels are available in the branch detail.
// A dot always occupies the same place, even when its label is hidden.
const pocketChart=[
 [0,94,147,[
  ['mseo','Товары',152,122,'n'],['yandex','Яндекс',43,120,'n'],['google','Google',35,141,'s',1],['ai','Поиск с ИИ',162,147,'s',1]]],
 [1,301,146,[
  ['context','Контекстная',228,119,'n'],['target','Таргетированная',349,123,'n'],['display','Медийная',375,156],
  ['retail','Витрины',205,145,'w',1],['promo','Промопосты',215,162,'s',1]]],
 [2,133,235,[
  ['vk','ВКонтакте',48,219,'n'],['tg','Telegram',138,216,'n'],['insta','Instagram',222,214,'n'],['max','MAX',281,221,'n'],
  ['tt','TikTok',57,235,'w'],['ok','ОК',204,244],['yt','YouTube',73,251],['zen','Дзен',256,244]]],
 [3,337,244,[
  ['pressmedia','СМИ',377,222,'n',1],['expert','Эксперты',311,228,'n',1],['special','Проекты',383,248,'s',1]]],
 [4,91,322,[
  ['landing','Сайт',41,315,'n'],['webstore','Магазин',154,315,'n']]],
 [5,303,327,[
  ['articles','Статьи',237,314,'n'],['video','Видео',369,306,'n'],['blog','Блог',230,332,'s',1],['podcasts','Подкаст',373,330,'s',1]]],
 [6,101,413,[
  ['ozon','Ozon',50,395,'n'],['wild','WB',119,388,'n'],['yaMarket','Маркет',177,389,'n'],['mega','Мегамаркет',52,447,'s',1],
  ['apteka','Аптеки',192,417,'s',1],['commerce','Магазин',237,388,'s',1]]],
 [7,341,423,[
  ['infl','Блогеры',282,392,'n'],['doctors','Врачи',372,398,'n'],['partner','Партнёры',270,428,'s',1]]],
 [8,99,518,[
  ['nativeapp','Мобильные',62,498,'n'],['miniapp','Мини-приложения',170,506,'n',1]]],
 [9,299,513,[
  ['demand','Спрос',236,491,'n'],['sales','Продажи',357,484,'n'],['web','Трафик',375,520]]],
 [10,99,604,[
  ['orm','ORM',43,579,'n'],['serm','SERM',168,578,'n'],['reviews','Отзывы',185,613]]],
 [11,314,606,[
  ['mail','Рассылки',255,574,'n'],['loyalty','Бонусы',370,576,'n']]]
];
const chainWide={yandex:'mseo',display:'context',zen:'ok',max:'insta',special:'expert',podcasts:'blog',mega:'ozon',commerce:'yaMarket'};
const chainSmall={display:'target',retail:'context',zen:'ok',special:'pressmedia',mega:'ozon',commerce:'yaMarket',max:'insta'};
const groupNames=['Поиск и SEO','Реклама','SMM','PR и СМИ','Сайты','Контент','Витрины','Авторы','Приложения','Аналитика','Репутация','Лояльность'];
const chartKeys=skyChart.flatMap(a=>a[3].map(t=>t[0]));
for(const layout of [skyChart,pocketChart]){
 const keys=layout.flatMap(a=>a[3].map(t=>t[0]));
 if(keys.length!==toolList.length||new Set(keys).size!==toolList.length||keys.some(k=>!toolsByKey[k]))throw Error('Проверьте схему')
}

// The same links drive the comparison table and its points on the map.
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
 if(page===0)return focusBase?Object.fromEntries(toolList.filter(t=>t.offer).map(t=>[t.key,true])):null;
 if(page!==6)return presence(page-1);
 const result=presence(0);
 for(const [id,n] of Object.entries(rollout))if(futureMonth>=n)result[id]=true;
 return result
}
function visitStar(key,hub,tap){
 if(!page)return jumpIn(sectors[hub],tap);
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
let displayMode='',starHeight=900;
const mapHeight=()=>mobile()?Math.max(815,Math.min(995,Math.round(420*innerHeight/innerWidth))):Math.max(900,Math.min(1330,Math.round(1600*innerHeight/innerWidth)));
function plotSky(){
 const small=mobile(),coords=small?pocketChart:skyChart;
 atlasNodes.replaceChildren();atlasData=[];displayMode='';
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('class','sky-lines');svg.setAttribute('aria-hidden','true');
 atlasNodes.append(svg);
 let order=0;
 for(const [hub,x,y,tips] of coords){
  const area=branches[hub];
  const wrap=document.createElement('div');wrap.className='sky-group';wrap.dataset.groupId=hub;
  wrap.style.setProperty('--delay',(order++*32)+'ms');
  const label=small?groupNames[hub]:({6:'Витрины',10:'Репутация'}[hub]||area.title);
  function place(name,key,X,Y,side='s',minimal=false){
   const main=!key;
   const node=makeNode(wrap,{name,key:main?'hub-'+hub:key,hub,tap:key,lit:false,family:main?'hub':'twig'});
   const info=atlasData.at(-1);info.x=X;info.y=Y;info.minimal=!!minimal;
   node.style.left=X+'px';node.dataset.side=side;
   if(main){
    const topic=profileTopic(hub);if(topic)node.dataset.topic=topic;
   }else{
    node.insertAdjacentHTML('beforeend','<i aria-hidden="true"></i>'+mark);
    node.setAttribute('aria-label',area.title+', '+toolsByKey[key].name);
    const parent=(small?chainSmall:chainWide)[key];
    const near=parent&&tips.find(t=>t[0]===parent);
    info.origin=near?[near[2],near[3]]:[x,y];
    const path=document.createElementNS(svg.namespaceURI,'path');path.classList.add('ray');path.dataset.ray=hub;path.dataset.key=key;
    info.path=path;svg.append(path)
   }
  }
  place(label,'',x,y);
  for(const [key,name,X,Y,side,minimal] of tips){
   if(areaByKey(key).k!==hub)throw Error('Проверьте связь '+key);
   place(name,key,X,Y,side,minimal)
  }
  atlasNodes.append(wrap)
 }
 const layer=document.createElementNS(svg.namespaceURI,'g');layer.setAttribute('class','bridges');svg.append(layer);
 for(const d of atlasData){d.btn.setAttribute('aria-pressed','false');bindBeam(d)}
 atlasNodes.dataset.format=small?'portrait':'wide';
 atlasNodes.classList.remove('settled');
}
function positionSky(){
 const small=mobile(),base=small?815:900,svg=$('.sky-lines');
 starHeight=mapHeight();
 $('#deck').style.setProperty('--map-height',starHeight+'px');
 const ordinate=y=>Math.round(y+(starHeight-base)*(y-(small?90:60))/(small?626:735));
 svg.setAttribute('viewBox','0 0 '+(small?420:1600)+' '+starHeight);
 for(const node of atlasData){
  const y=ordinate(node.y);node.btn.style.top=y+'px';
  if(node.path){
   const [sx,sy]=node.origin;
   node.path.setAttribute('d','M'+sx+' '+ordinate(sy)+' L'+node.x+' '+y)
  }
 }
}
function paintSky(){
 const points=stateForSky(),all=points===null,lit=new Set();
 if(points)for(const id of Object.keys(points))lit.add(toolsByKey[id].k);
 const brand=page>0&&page<4;
 const next=[page,focusBase,page===6?futureMonth:0].join(':');
 if(next===displayMode)return;
 const previous=displayMode;displayMode=next;
 hubMap.classList.toggle('dim',!all);
 if(previous)atlasNodes.classList.add('settled');
 for(const item of atlasData){
  const {btn,tap,hub,name,path,minimal}=item,main=!tap;
  const on=all||(main?lit.has(hub):!!points[tap]);
  const hasExample=brand&&on;
  const count=page===6&&main&&hub===6?platformCount('sales',1):page===6&&main&&hub===2?platformCount('social',1):
   brand&&main&&profileTopic(hub)?byProfile(profileTopic(hub),page-1):
   (brand&&tap==='apteka'?platformRows.sales.slice(5).filter(row=>!!row[[1,3,4][page-1]]).length:0);
  item.target=hasExample?(tap?points[tap]:brandHot[page-1]?.[hub]?.[1]):'';
  btn.classList.toggle('lit',on);
  btn.classList.toggle('point-only',minimal&&(all||!on));
  btn.disabled=!on;
  if(main){
   btn.parentElement.classList.toggle('included',on);
   if(brand&&profileTopic(hub)&&on)btn.title=topicNames[profileTopic(hub)];else btn.removeAttribute('title');
  }
  const text=btn.querySelector('span');
  if(count&&on)text.dataset.number=count;else delete text.dataset.number;
  btn.setAttribute('aria-label',(main?name:branches[hub].title+', '+toolsByKey[tap].name)+(count?', '+count:''));
  if(path)path.classList.toggle('included',on);
  if(!reduced.matches&&previous&&on&&!all&&!item.lit){
   const svg=btn.querySelector('svg');
   svg.animate([{opacity:.3,transform:'scale(.55)'},{opacity:1,transform:'scale(1.3)',offset:.52},{opacity:1,transform:'scale(1)'}],
    {duration:485,delay:hub*18,easing:'ease-out'})
  }
  item.lit=on;
 }
}
function syncSky(){
 if(viewState||!mapPage())return;
 const build=atlasNodes.dataset.format!==(mobile()?'portrait':'wide');
 const changed=build||starHeight!==mapHeight();
 if(build)plotSky();
 if(changed)positionSky();
 paintSky();
 if(changed)refreshNode()
}
