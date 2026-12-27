'use strict';
const pillars=[['Привлечение',[0,1,3,7]],['Собственные каналы',[2,5,4,8]],['Продажи и удержание',[6,10,11,9]]];
const layoutOrder=pillars.flatMap(p=>p[1]);
const shortNames=['Поиск и SEO','Реклама','SMM','PR и СМИ','Сайты','Контент','Онлайн-продажи','Авторы','Приложения','Аналитика','Репутация','Лояльность'];
const subtitles=[
 'Яндекс:yandex,Google:google,маркетплейсы:mseo,ИИ:ai',
 'Контекстная:context,таргетированная:target,медийная:display',
 'ВКонтакте:vk,Telegram:tg,Instagram:insta,TikTok:tt,YouTube:yt,Дзен:zen',
 'СМИ:pressmedia,эксперты:expert,спецпроекты:special',
 'Сайт бренда:landing,интернет-магазин:webstore',
 'Статьи:articles,видео:video,блоги:blog,подкасты:podcasts',
 'Маркетплейсы:ozon,магазины:commerce,аптеки:apteka',
 'Блогеры:infl,врачи:doctors,партнёрские программы:partner',
 'Мобильные приложения:nativeapp,мини-приложения:miniapp',
 'Спрос:demand,трафик:web,продажи:sales',
 'ORM:orm,SERM:serm,отзывы:reviews',
 'Рассылки:mail,программа лояльности:loyalty'
];
const planTitles=['SEO карточек:mseo','','ВКонтакте:vk,Telegram:tg,Одноклассники:ok','','Сайт бренда:landing','Статьи в Дзене:articles,видео:video','Ozon:ozon,Wildberries:wild,Маркет:yaMarket,магазины:commerce','Блогеры:infl,врачи:doctors','','Спрос:demand,переходы:web,заказы:sales','ORM:orm,SERM:serm,отзывы:reviews',''];
const branches=sectors.map((s,i)=>({...s,i,twigs:subtitles[i],plan:planTitles[i]}));
const hubMap=$('#map'),atlasNodes=$('#nodes'),sectorBox=$('#sector-view');
let viewState=null,atlasData=[],atlasActive='';
const branchHit=(index,p)=>p===0?sectors[index].items.some(t=>t.offer):!!brandHot[p-1]?.[index];
const areaByKey=key=>sectors[toolsByKey[key]?.k]||sectorsById[key];
const branchCount=p=>layoutOrder.filter(i=>branchHit(i,p)).length;
const mark='<svg class="mark" aria-hidden="true"><use href="#spark"/></svg>';
// Keys point to a specific example. A grey dash means the direction has no linked example.
const brandHot=[
 {0:['Маркет','wy'],6:['Маркетплейсы','oz'],10:['Отзывы и вопросы','wh']},
 {0:['Ютека','ut'],2:['Telegram','gtg'],4:['Сайт продукта','gep'],6:['Магазины и аптеки','geb'],10:['Отзывы','ut'],11:['Купоны','gloy']},
 {1:['Промопост','choice'],2:['ВКонтакте','vk'],4:['Интернет-магазин','dr'],5:['Блог','blog'],6:['Маркетплейсы','doz'],7:['Партнёры','partner'],9:['Промокоды','partner'],10:['Отзывы','ratings'],11:['Скидки','discount']}
];
function makeNode(el,{name,key,hub,tap='',target='',lit=false,family='hub',disabled=false}){
 const btn=document.createElement('button');
 btn.className='node '+family+(lit?' lit':'');
 btn.dataset.key=key;btn.disabled=disabled;
 if(family==='hub')btn.dataset.hub=hub;
 btn.setAttribute('aria-label',name);
 btn.innerHTML='<span>'+esc(name)+'</span>';
 if(family!=='twig')btn.insertAdjacentHTML('beforeend',mark);
 if(!disabled)btn.onclick=()=>{
   if(viewState)return selectStar(key);
   if(page)return brandPoint(name,target);
   jumpIn(areaByKey(tap)||sectors[hub],tap)
 };
 el.append(btn);
 atlasData.push({btn,key,hub,tap,target,lit,name});
 return btn
}
function seedSky(){
 atlasNodes.replaceChildren();atlasData=[];
 if(viewState){
  atlasNodes.style.setProperty('--rows',viewState.items.length);
  for(const t of viewState.items)makeNode(atlasNodes,{name:t.name,key:t.key,hub:viewState.s.k,lit:!!t.offer,family:'leaf'});
  return
 }
 const mini=page>0;
 for(const [heading,ids] of pillars){
  let col=document.createElement('div');col.className='pillar';
  col.innerHTML='<h3>'+heading+'</h3>';
  for(const i of ids){
    const b=branches[i],lit=branchHit(i,page),example=brandHot[page-1]?.[i];
    let row=document.createElement('div');row.className='branch'+(lit?' present':'');
    const btn=makeNode(row,{name:mini?shortNames[i]:b.title,key:'hub-'+i,hub:i,lit,target:example?.[1],disabled:(mini||focusBase)&&!lit});
    if(!mini&&shortNames[i]!==b.title){
      btn.querySelector('span').className='desktop-name';
      btn.insertAdjacentHTML('beforeend','<span class="compact-name">'+shortNames[i]+'</span>')
    }
    if(mini){
      if(lit){
        btn.setAttribute('aria-label',shortNames[i]+', '+example[0]);
        btn.insertAdjacentHTML('beforeend','<small>'+example[0]+'</small>')
      }
    }else{
      const data=focusBase?(b.plan||''):b.twigs;
      const ex=document.createElement('div');ex.className='twigs';
      if(data)for(const e of data.split(',')){
        let [name,tap]=e.split(':');
        if(!areaByKey(tap)||areaByKey(tap).k!==i||focusBase&&!toolsByKey[tap].offer)throw Error('Missing link '+tap);
        makeNode(ex,{name,key:tap,tap,hub:i,lit:!!toolsByKey[tap]?.offer,family:'twig'})
      }
      row.append(ex)
    }
    col.append(row)
  }
  atlasNodes.append(col)
 }
}
function toggleSky(){
 hubMap.classList.toggle('dim',focusBase&&!viewState);
 $('#focus').setAttribute('aria-pressed',String(focusBase));
 $('#focus').childNodes[1].nodeValue=focusBase?'Весь промомикс ':'С чего начнём ';
 document.body.classList.toggle('planned',focusBase&&page===0);
}
function reflectMap(){
 viewState=null;sectorBox.hidden=true;sectorBox.replaceChildren();
 document.body.classList.remove('zoomed');hubMap.hidden=page>3;atlasActive='';
 toggleSky();if(page<4)seedSky();else{atlasData=[];atlasNodes.replaceChildren()}
}

function compareAll(){
 const names=['Адеметикс','Гепарамакс Форте','Dr. Zubareva','План на июнь'];
 const views=[1,0,2,3];
 const caps=['План на июнь','Сейчас','Гепара&shy;макс Форте','Зубарева'];
 let html='<h3>«Адеметикс» и другие бренды</h3><div class="triptych"><div class="match-key"><b>Направления</b>'+layoutOrder.map(k=>'<span>'+shortNames[k]+'</span>').join('')+'</div>';
 for(const p of views){
   const dest=p||6,cap=names[p?p-1:3];
   html+='<button data-go="'+dest+'" aria-label="'+esc(cap)+', '+branchCount(p)+' из 12"><b><span class="desktop-name">'+cap+'</span><span class="compact-name">'+caps[p]+'</span><strong>'+branchCount(p)+'</strong></b>';
   for(const k of layoutOrder){
     const on=branchHit(k,p);
     html+='<span aria-label="'+esc(shortNames[k])+', '+(on?'есть':'без примера')+'">'+(on?mark:'–')+'</span>'
   }
   html+='</button>'
 }
 pop(html+'</div>','wide compare-sheet')
}


function brandPoint(title,key){
 let i=page-1,photos=comparisons[i][2],r=photos.findIndex(p=>p[2]===key);
 if(r>=0){gallery(i,r);return}
 let candidates=directories[i].flatMap(a=>a.slice(1)).filter(t=>t.split(':')[0]===key);
 let text=candidates.length?candidates[0].split(':')[1]:title;
 let img={gozon:'ge-buy',gwb:'ge-buy',gap:'ge-buy',gtg:'ge-loyal',gloy:'ge-loyal',ut:'ge-buy',doctor:'ge-main',dtg:'zub-choice',doz:'zub-choice',dwb:'zubwb1',dya:'zub-choice',partner:'zub-partner',dtglab:'zub-shop',dmail:'zub-shop',oz:'wb1',wy:'yamform',ya:'yamform',wh:'label',yq:'ruprice'}[key];
 if(key==='oz'||key==='wy'||key==='dmail'||key==='dtglab'||key==='dya'||key==='doctor')img=null;
 if(img)preview(img,comparisons[i][0]+' · '+text,key);
 else pop('<small>'+esc(comparisons[i][0])+'</small><h3>'+esc(text)+'</h3><div class="detail-links">'+href(refs[key],'Открыть '+(text===title?text:'источник'))+'<button class="link" data-dir="'+i+'">Все ссылки '+icon('plus')+'</button></div>')
}
function jumpIn(s,key){
 if(!s)return;
 if(dialog.open)dialog.close();
 const items=s.items.filter(t=>!focusBase||t.offer);
 if(!items.length)return;
 viewState={s,items};
 document.body.classList.add('zoomed');sectorBox.hidden=false;
 sectorBox.innerHTML='<button data-space="back" class="backsky">'+icon('arr')+(focusBase?' План работ':' Весь промомикс')+'</button><button class="lookup" data-space="index">'+icon('lens')+' Поиск по схеме</button><div class="sector-about"><h2>'+esc(s.title)+'</h2></div><div id="star-info" aria-live="polite"></div>';
 toggleSky();seedSky();selectStar(items.find(t=>t.key===key)?.key||items[0].key);
 if(!reduced.matches)sectorBox.animate([{opacity:0},{opacity:1}],{duration:280,easing:'ease-out'})
}
function selectStar(key){
 let t=toolsByKey[key];if(!t||!viewState)return;
 atlasActive=key;
 atlasData.forEach(pt=>pt.btn.setAttribute('aria-pressed',String(pt.key===key)));
 let tip=$('#star-info');
 tip.innerHTML='<h3>'+esc(t.name)+'</h3><p>'+esc(t.detail)+'</p><div class="detail-links">'+toolLinks(t)+'</div><div class="deep">'+(t.offer?'<button data-offer="'+(t.offer-1)+'">В плане работ '+icon('plus')+'</button>':'')+moreOf(t.key)+'</div>';
 if(!reduced.matches)tip.animate([{opacity:.2,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:230});
 history.replaceState(null,'','#1/'+(focusBase?'plan':viewState.s.id)+'/'+key)
}
function moreOf(k){
 const destinations={
  mseo:[5,'Карточки товаров'],demand:[4,'Спрос на бренд'],
  web:[6,'План на полгода'],sales:[6,'План на полгода'],landing:[6,'Путь к заказу'],articles:[6,'Путь к заказу'],
  ozon:[1,'Адеметикс'],wild:[5,'Примеры карточек'],yaMarket:[5,'Примеры карточек'],reviews:[1,'Отзывы и вопросы'],
  loyalty:[2,'Гепарамакс Форте'],apteka:[2,'Где купить'],partner:[3,'Dr. Zubareva'],webstore:[3,'Dr. Zubareva']
 };
 const d=destinations[k];if(!d)return '';
 return '<button '+(d[1]==='Путь к заказу'?'data-route':'data-go="'+d[0]+'"')+'>'+d[1]+icon('arr')+'</button>'
}
function closeSky(){
 if(!viewState)return;
 viewState=null;sectorBox.hidden=true;sectorBox.innerHTML='';document.body.classList.remove('zoomed');atlasActive='';
 history.replaceState(null,'',focusBase?'#1/plan':'#1');
 toggleSky();seedSky()
}
const synonyms={
 yandex:'Яндекс яндекс поиск yandex',google:'гугл',ai:'нейросети Алиса',
 context:'контекст яндекс директ',target:'таргет VK реклама',display:'медиареклама баннеры',
 retail:'продвижение на маркетплейсах',pressmedia:'пиар пресса',
 vk:'вк vkontakte',ok:'ок',tg:'телеграм телега',tt:'тикток тик ток',yt:'ютуб ютьюб',insta:'инстаграм инста',max:'макс',
 orm:'орм мониторинг интернета',serm:'серм',mseo:'сео карточки оптимизация',video:'видео VK Видео Rutube',
 ozon:'озон',wild:'вайлдберриз вб WB',yaMarket:'yandex market',demand:'вордстат wordstat',web:'метрика',partner:'партнеры'
};
function searchSky(){
 pop('<h3>Промомикс</h3><div class="searchbar"><input id="find-star" type="search" placeholder="Например, реклама или TikTok" aria-label="Поиск по схеме"><button id="planned-only" aria-pressed="'+focusBase+'">В плане работ</button></div><div id="star-results"></div>','wide sky-index');
 let field=$('#find-star'),button=$('#planned-only'),planned=focusBase;
 const norm=t=>t.toLowerCase().replaceAll('ё','е').replace(/[^a-zа-я0-9]/g,'');
 function fill(){
  const q=norm(field.value);
  const blocks=layoutOrder.map(k=>{
   const s=sectors[k],matches=s.items.filter(t=>(!planned||t.offer)&&[s.title,t.name,synonyms[t.key]||''].some(m=>norm(m).includes(q)));
   if(!matches.length)return '';
   return '<div><h4>'+esc(s.title)+'</h4>'+matches.map(t=>'<button data-star="'+t.key+'">'+esc(t.name)+'</button>').join('')+'</div>'
  }).join('');
  $('#star-results').innerHTML=blocks?'<div class="index-list">'+blocks+'</div>':'<div class="found-count">Попробуйте другое название</div>'
 }
 button.onclick=()=>{planned=!planned;button.setAttribute('aria-pressed',String(planned));fill()};
 field.oninput=fill;fill();if(!mobile())field.focus();
}
// Keep links in previously distributed PDFs usable after consolidating the hierarchy.
const legacySections={context:'context',target:'target',display:'display',retail:'retail',messages:'tg',video:'video',commerce:'commerce',serm:'serm',ai:'ai'};
const legacyLinks={core:'mseo',organic:'yandex',direct:'context',vkads:'target',banners:'display',sponsored:'retail',interview:'expert',amb:'partner',promo:'partner',mobileweb:'landing',buywhere:'landing',appstore:'nativeapp',gplay:'nativeapp',rustore:'nativeapp',aso:'nativeapp',metrika:'web',utm:'web',funnel:'sales',attrib:'sales',mentions:'orm',questions:'reviews',repquery:'serm',rewards:'loyalty',nextorder:'mail',discount:'loyalty',answers:'ai'};
function openBranch(group,key){
 if(group==='plan'){
   focusBase=true;toggleSky();seedSky();
   if(key&&toolsByKey[key]?.offer)jumpIn(areaByKey(key),key);
   else history.replaceState(null,'','#1/plan');
   return
 }
 const route=toolsByKey[key]?.key||legacyLinks[key]||legacySections[group];
 const s=areaByKey(route)||sectorsById[group];
 if(s)jumpIn(s,route)
}
document.addEventListener('click',ev=>{
 let b=ev.target.closest('button');if(!b)return;let d=b.dataset;
 if(d.dir!=null)directory(+d.dir);
 if(d.space==='back')closeSky();
 if(d.space==='index')searchSky();
 if(d.route!=null){show(6);toggleRoute(true)}
 if(d.star){focusBase=$('#planned-only').getAttribute('aria-pressed')==='true';jumpIn(areaByKey(d.star),d.star)}
});
