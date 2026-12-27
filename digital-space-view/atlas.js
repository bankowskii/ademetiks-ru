'use strict';
// A single order is shared by the overview, three profiles and comparison.
const branches=[
 ['Поиск и SEO','seo ai','Яндекс:yandex,Google:google,семантика:core,поиск с ИИ:ai','Семантика:core,группы запросов:cluster,позиции:positions'],
 ['Реклама','context target display retail','Контекстная:context,таргетированная:target,медийная:display'],
 ['SMM','social messages video content','ВКонтакте:vk,Telegram:tg,Instagram:insta,YouTube:yt,Дзен:zen','ВКонтакте:vk,Telegram:tg,Одноклассники:ok'],
 ['PR и СМИ','press','Публикации:pressmedia,эксперты:expert,спецпроекты:special'],
 ['Сайты','sites','Сайт бренда:landing,интернет-магазин:webstore','Состав:landing,документы:proofdocs,где купить:buywhere'],
 ['Контент-маркетинг','content video','Статьи:articles,видео:video,подкасты:podcasts','Дзен:zen,40 статей:articles,видео:answersvideo'],
 ['Онлайн-продажи','market commerce','Маркетплейсы:market,магазины:commerce,аптеки:apteka','Ozon:ozon,Wildberries:wild,Маркет:yaMarket,2 заявки:apply'],
 ['Авторы и партнёры','authors','Блогеры:infl,эксперты:doctors,амбассадоры:amb','Врачи:doctors,блогеры:infl,промокоды:promo'],
 ['Приложения','apps','App Store:appstore,Google Play:gplay,RuStore:rustore'],
 ['Аналитика','data','Метрика:metrika,воронка продаж:funnel,атрибуция:attrib','Переходы:utm,корзины:funnel,заказы:attrib'],
 ['Управление репутацией','orm serm','Мониторинг:mentions,отзывы:reviews,ORM:orm,SERM:serm','Упоминания:mentions,ответы:replies,SERM:serm'],
 ['CRM и лояльность','crm','Рассылки:mail,бонусы:rewards,скидки:discount']
].map(([title,ids,twigs,plan],i)=>({title,ids:ids.split(' '),twigs,plan,i}));
const pillars=[['Привлечение',[0,1,3,7]],['Собственные каналы',[2,5,4,8]],['Продажи и удержание',[6,10,11,9]]];
const layoutOrder=pillars.flatMap(p=>p[1]);
const shortNames=['Поиск и SEO','Реклама','SMM','PR и СМИ','Сайты','Контент','Онлайн-продажи','Авторы','Приложения','Аналитика','Репутация','Лояльность'];
const branchOf=s=>[0,1,1,1,2,2,5,5,3,7,4,8,6,1,6,10,10,11,9,0][s.k];
const directSets=branches.map(b=>b.ids.flatMap(id=>sectorsById[id].items).filter(t=>branchOf(sectors[t.k])===b.i));
const hubMap=$('#map'),atlasNodes=$('#nodes'),sectorBox=$('#sector-view');
let viewState=null,atlasData=[],atlasActive='';
const branchHit=(index,p)=>p===0?directSets[index].some(t=>t.offer):!!brandHot[p-1]?.[index];
const areaByKey=key=>sectorsById[key]||sectors[toolsByKey[key]?.k];
const branchCount=p=>layoutOrder.filter(i=>branchHit(i,p)).length;
const mark='<svg class="mark" aria-hidden="true"><use href="#spark"/></svg>';

// Keys point to a specific example. A grey dash means the direction has no linked example.
const brandHot=[
 {0:['Маркет','wy'],6:['Маркетплейсы','oz'],10:['Отзывы и вопросы','wh']},
 {0:['Ютека','ut'],2:['Telegram','gtg'],4:['Сайт продукта','gep'],6:['Магазины и аптеки','geb'],10:['Отзывы','ut'],11:['Купоны','gloy']},
 {1:['Нативный пост','choice'],2:['ВКонтакте','vk'],4:['Интернет-магазин','dr'],5:['Блог','blog'],6:['Маркетплейсы','doz'],7:['Партнёры','partner'],9:['Промокоды','partner'],10:['Отзывы','ratings'],11:['Скидки','discount']}
];
const wrapWords={Структурированные:'Структури­рованные',Пользовательский:'Пользова­тельский',Прототипирование:'Прототипи­рование',Специализированные:'Специализи­рованные',Дополнительные:'Дополни­тельные',Рекомендательные:'Рекоменда­тельные'};
function makeNode(el,{name,key,hub,tap='',target='',lit=false,family='hub',disabled=false}){
 const btn=document.createElement('button');
 btn.className='node '+family+(lit?' lit':'');
 btn.dataset.key=key;btn.disabled=disabled;
 if(family==='hub')btn.dataset.hub=hub;
 const visible=family==='leaf'?name.split(' ').map(word=>wrapWords[word]||word).join(' '):name;
 btn.setAttribute('aria-label',name);
 btn.innerHTML='<span>'+esc(visible)+'</span>';
 if(family!=='twig')btn.insertAdjacentHTML('beforeend',mark);
 if(!disabled)btn.onclick=()=>{
   if(viewState)return selectStar(key);
   if(page)return brandPoint(name,target);
   jumpIn(areaByKey(tap)||sectorsById[branches[hub].ids[0]],tap,hub)
 };
 el.append(btn);
 atlasData.push({btn,key,hub,tap,target,lit,name});
 return btn
}
function seedSky(){
 atlasNodes.replaceChildren();atlasData=[];
 if(viewState){
  for(const t of viewState.s.items)makeNode(atlasNodes,{name:t.name,key:t.key,hub:viewState.g.i,lit:!!t.offer,family:'leaf'});
  return
 }
 const mini=page>0;
 for(const [heading,ids] of pillars){
  let col=document.createElement('div');col.className='pillar';
  col.innerHTML='<h3>'+heading+'</h3>';
  for(const i of ids){
    const b=branches[i],lit=branchHit(i,page),example=brandHot[page-1]?.[i];
    let row=document.createElement('div');row.className='branch'+(lit?' present':'');
    const btn=makeNode(row,{name:mini?shortNames[i]:b.title,key:'hub-'+i,hub:i,lit,target:example?.[1],disabled:mini&&!lit});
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
        if(!areaByKey(tap))throw Error('Missing link '+tap);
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
function jumpIn(s,key,groupIndex){
 if(!s)return;
 if(dialog.open)dialog.close();
 let g=branches[groupIndex]||branches[branchOf(s)];
 if(!g.ids.includes(s.id))g=branches[branchOf(s)];
 viewState={s,g};
 document.body.classList.add('zoomed');sectorBox.hidden=false;
 let choices=g.ids.map(id=>sectorsById[id]);
 let short={social:'Соцсети',messages:'Мессенджеры',content:'Контент',video:'Видео',context:'Контекстная',target:'Таргетированная',display:'Медийная',retail:'На маркетплейсах',seo:'SEO',ai:'Поиск с ИИ',market:'Маркетплейсы',commerce:'Магазины и аптеки',orm:'ORM',serm:'SERM'};
 sectorBox.innerHTML='<button data-space="back" class="backsky">'+icon('arr')+' Весь промомикс</button><div class="sector-about"><small>'+esc(g.title)+'</small><h2>'+esc(s.title)+'</h2><p>'+esc(s.goal)+'</p><div class="branch-tabs">'+(choices.length>1?choices.map(c=>'<button data-branch="'+c.id+'" aria-pressed="'+(s===c)+'">'+esc(short[c.id]||c.title)+'</button>').join(''):'')+'</div></div><div id="star-info" aria-live="polite"></div><button class="lookup" data-space="index">'+icon('lens')+' Все инструменты</button>';
 if(g.title===s.title)sectorBox.querySelector('small').hidden=true;
 toggleSky();seedSky();selectStar(toolsByKey[key]&&toolsByKey[key].k===s.k?key:s.items[0].key);
 if(!reduced.matches)sectorBox.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:570,easing:'ease-out'});
 history.replaceState(null,'','#1/'+s.id+'/'+atlasActive)
}
function selectStar(key){
 let t=toolsByKey[key];if(!t||!viewState)return;
 atlasActive=key;
 atlasData.forEach(pt=>{if(pt.btn)pt.btn.setAttribute('aria-pressed',pt.key===key?'true':'false')});
 let tip=$('#star-info');
 tip.innerHTML='<h3>'+esc(t.name)+'</h3><p>'+esc(t.detail)+'</p><div class="detail-links">'+toolLinks(t)+(t.offer?'<button data-offer="'+(t.offer-1)+'">В плане работ '+icon('plus')+'</button>':'')+'</div>';
 if(!reduced.matches)tip.animate([{opacity:.12},{opacity:1}],{duration:260});
 history.replaceState(null,'','#1/'+viewState.s.id+'/'+key)
}
function closeSky(){
 if(!viewState)return;
 viewState=null;sectorBox.hidden=true;sectorBox.innerHTML='';document.body.classList.remove('zoomed');atlasActive='';
 history.replaceState(null,'',focusBase?'#1/plan':'#1');
 toggleSky();seedSky()
}
function searchSky(){
 pop('<h3>Промомикс</h3><div class="searchbar"><input id="find-star" type="search" placeholder="Например, SERM, Telegram, реклама" aria-label="Найти инструмент"><button id="planned-only" aria-pressed="false">В плане работ</button></div><div id="star-results"></div>','wide sky-index');
 let field=$('#find-star'),button=$('#planned-only'),planned=false;
 const norm=t=>t.toLowerCase().replaceAll('ё','е').replace(/[^a-zа-я0-9]/g,'');
 const aliases={social:'смм smm социальные сети',press:'пиар pr',context:'контекст контекстная реклама',target:'таргет таргетированная реклама',display:'медиареклама медийная реклама',orm:'орм управление репутацией',serm:'серм управление репутацией',seo:'сео оптимизация',market:'маркетплейсы маркетплейс'};
 const names={yt:'ютуб ютьюб',tg:'телеграм телега',vk:'вк vkontakte',insta:'инстаграм инста',wild:'вайлдберриз вб wb',ozon:'озон',zen:'дзен'};
 function fill(){
  let q=norm(field.value),count=0;
  let blocks=sectors.map(s=>{
   let g=branches[branchOf(s)],matches=s.items.filter(t=>(!planned||t.offer)&&[s.title,t.name,g.title,names[t.key]||'',aliases[s.id]||'',s.id].some(m=>norm(m).includes(q)));
   if(!matches.length)return '';
   count+=matches.length;
   return '<div><h4>'+esc(s.title)+'</h4>'+matches.map(t=>'<button class="'+(t.offer?'is-planned':'')+'" data-star="'+t.key+'">'+esc(t.name)+'</button>').join('')+'</div>'
  });
  $('#star-results').innerHTML='<div class="found-count">'+(count?'Найдено '+count:'Попробуйте другое название')+'</div><div class="index-list">'+blocks.join('')+'</div>';
 }
 button.onclick=()=>{planned=!planned;button.setAttribute('aria-pressed',String(planned));fill()};field.oninput=fill;fill();if(!mobile())field.focus();
}
document.addEventListener('click',ev=>{
 let b=ev.target.closest('button');if(!b)return;let d=b.dataset;
 if(d.dir!=null)directory(+d.dir);
 if(d.space==='back')closeSky();
 if(d.space==='index')searchSky();
 if(d.branch&&viewState)jumpIn(sectorsById[d.branch],null,viewState.g.i);
 if(d.star){let t=toolsByKey[d.star];jumpIn(sectors[t.k],d.star)}
});
