'use strict';
// A single star represents one direction. Each labelled satellite is an actual link.
// Coordinates use the same fixed artboards as the rest of the deck, in CSS pixels.
const skyChart=[
 [0,194,183,[
  ['mseo','Маркетплейсы',110,133,'n'],['google','Google',255,116,'n'],['ai','Поиск с ИИ',332,163,'n'],['yandex','Яндекс',86,243]]],
 [1,550,167,[
  ['context','Контекстная',418,130,'n'],['target','Таргетированная',665,115,'n'],['display','Медийная',426,224],['retail','На маркетплейсах',690,227]]],
 [2,997,180,[
  ['vk','ВКонтакте',835,131,'n'],['tg','Telegram',966,116,'n'],['insta','Instagram',1108,125,'n'],['tt','TikTok',1202,210,'e'],
  ['yt','YouTube',1093,241],['zen','Дзен',914,240],['ok','ОК',805,194,'w'],['max','MAX',1215,145,'n']]],
 [3,1401,192,[
  ['pressmedia','Публикации',1340,132,'n'],['expert','Эксперты',1494,153,'n'],['special','Спецпроекты',1481,244]]],
 [4,325,363,[
  ['landing','Сайт бренда',152,345,'n'],['webstore','Интернет-магазин',477,322,'n']]],
 [5,1262,363,[
  ['articles','Статьи',1075,333,'n'],['blog','Блог',1434,327,'n'],['video','Видео',1088,426],['podcasts','Подкасты',1470,402]]],
 [6,299,528,[
  ['ozon','Ozon',94,462,'n'],['wild','Wildberries',259,454,'n'],['yaMarket','Яндекс Маркет',460,483,'n'],
  ['apteka','Интернет-аптеки',109,583],['commerce','Онлайн-магазины',490,582]]],
 [7,1291,533,[
  ['infl','Блогеры',1107,513,'n'],['doctors','Врачи',1462,500,'n'],['partner','Партнёрские программы',1113,589]]],
 [8,183,721,[
  ['nativeapp','Мобильные',113,663,'n'],['miniapp','Мини-приложения',335,705,'n']]],
 [9,534,715,[
  ['demand','Спрос',420,660,'n'],['web','Трафик',681,645,'n'],['sales','Продажи',682,734]]],
 [10,997,707,[
  ['orm','ORM',871,679,'n'],['serm','SERM',1143,680,'n'],['reviews','Отзывы',786,763]]],
 [11,1386,731,[
  ['mail','Рассылки',1283,674,'n'],['loyalty','Бонусы',1489,683,'n']]]
];
// On a phone the title moves above the map. Selecting a hub opens its complete list.
const pocketChart=[
 [0,103,170,[['yandex','Яндекс',55,142,'n'],['google','Google',154,145,'n'],['mseo','Карточки',195,169]]],
 [1,280,169,[['context','Контекстная',237,138,'n'],['target','Таргетированная',351,147,'n'],['display','Медийная',365,187]]],
 [2,130,270,[['vk','ВКонтакте',53,238,'n'],['tg','Telegram',142,232,'n'],['insta','Instagram',227,239,'n'],
  ['tt','TikTok',62,278,'w'],['yt','YouTube',95,304],['zen','Дзен',204,291],['ok','ОК',256,270,'e']]],
 [3,328,266,[['pressmedia','СМИ',361,243,'n'],['special','Спецпроекты',365,299]]],
 [4,98,367,[['landing','Сайт бренда',51,357,'n'],['webstore','Магазин',169,344,'n']]],
 [5,294,361,[['articles','Статьи',242,347,'n'],['video','Видео',367,357,'n']]],
 [6,126,462,[['ozon','Ozon',40,442,'n'],['wild','WB',121,434,'n'],['yaMarket','Маркет',186,434,'n'],['commerce','Магазины',182,456,'e']]],
 [7,304,465,[['infl','Блогеры',254,434,'n'],['doctors','Врачи',366,439,'n']]],
 [8,105,562,[['nativeapp','Мобильные',57,543,'n'],['miniapp','Мини-приложения',164,534,'n']]],
 [9,289,562,[['demand','Спрос',253,539,'n'],['sales','Продажи',371,534,'n'],['web','Трафик',378,560]]],
 [10,103,668,[['orm','ORM',47,630,'n'],['serm','SERM',174,633,'n'],['reviews','Отзывы',196,672]]],
 [11,307,673,[['mail','Рассылки',257,633,'n'],['loyalty','Бонусы',365,626,'n']]]
];
const chainWide={yandex:'mseo',display:'context',retail:'target',zen:'ok',yt:'tt',max:'insta',special:'expert',video:'articles',podcasts:'blog',apteka:'ozon',commerce:'yaMarket',partner:'infl',reviews:'orm'};
const chainSmall={display:'target',yt:'tt',ok:'zen',special:'pressmedia',commerce:'yaMarket',web:'sales',reviews:'serm'};
const orbit=[0,1,2,3,5,7,11,10,9,8,6,4];
function plotSky(){
 const small=mobile(),coords=small?pocketChart:skyChart;
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('class','sky-lines');svg.setAttribute('aria-hidden','true');
 svg.setAttribute('viewBox',small?'0 0 420 815':'0 0 1600 900');
 const graphs=[],paths=[];
 atlasNodes.append(svg);
 const foreground=focusBase;
 for(const [hub,x,y,tips] of coords){
  const area=branches[hub],enabled=branchHit(hub,0);
  const wrap=document.createElement('div');wrap.className='sky-group'+(enabled?' included':'');
  wrap.dataset.groupId=hub;
  wrap.style.setProperty('--delay',(orbit.indexOf(hub)*31)+'ms');
  const label=small?['Поиск и SEO','Реклама','SMM','PR','Сайты','Контент','Онлайн-продажи','Авторы','Приложения','Аналитика','Репутация','Лояльность'][hub]:area.title;
  const place=(name,key,X,Y,side='s',main=false)=>{
   const on=main?enabled:!!toolsByKey[key].offer;
   const node=makeNode(wrap,{name,key:main?'hub-'+hub:key,hub,tap:main?'':key,lit:on,disabled:foreground&&!on,family:main?'hub':'twig'});
   node.style.left=X+'px';node.style.top=Y+'px';node.dataset.side=side;
   if(!main){
    node.insertAdjacentHTML('beforeend','<i aria-hidden="true"></i>');
    node.setAttribute('aria-label',area.title+', '+toolsByKey[key].name);
    const parent=(small?chainSmall:chainWide)[key];
    const near=parent&&tips.find(t=>t[0]===parent);
    const start=near?[near[2],near[3]]:[x,y];
    paths.push('<path class="ray'+(on?' included':'')+'" data-ray="'+hub+'" d="M'+start.join(' ')+' L'+X+' '+Y+'"/>')
   }
  };
  place(label,'',x,y,'s',true);
  for(const [key,name,X,Y,side] of tips){
   if(areaByKey(key).k!==hub)throw Error('Проверьте связь '+key);
   place(name,key,X,Y,side)
  }
  atlasNodes.append(wrap);graphs.push(wrap)
 }
 svg.innerHTML=paths.join('');
 for(const g of graphs){
   const lines=[...svg.querySelectorAll('[data-ray="'+g.dataset.groupId+'"]')];
   function emphasize(on){
    g.classList.toggle('emphasis',on);lines.forEach(s=>s.classList.toggle('emphasis',on))
   }
   g.onpointerover=g.onfocusin=()=>emphasize(true);
   g.onpointerout=g.onfocusout=()=>emphasize(false)
 }
 atlasNodes.dataset.format=small?'portrait':'wide';
}
function syncSky(){
 if(page===0&&!viewState&&atlasNodes.dataset.format!==(mobile()?'portrait':'wide'))seedSky()
}
const chartKeys=skyChart.flatMap(a=>a[3].map(t=>t[0]));
if(new Set(chartKeys).size!==toolList.length||chartKeys.length!==toolList.length)throw Error('Проверьте схему');
