'use strict';
const titles=['Диджитал-маркетинг 2027','Адеметикс','Гепарамакс Форте','Наталья Зубарева','Поисковый спрос','Капсулы или таблетки?','Путь к заказу','Приоритеты','Коммерческое предложение','Что нужно для старта'];
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const slug=n=>String(n).padStart(2,'0');
const money=n=>n.toLocaleString('ru-RU');
const scenes=$$('section'),dialog=$('#modal'),inside=$('#inside');
const refs={
 ya:'https://market.yandex.ru/card/vitaminy-dlya-pecheni-ademetiks-30-bad-dlya-pecheni/5223106713',
 wb:'https://www.wildberries.ru/catalog/363095666/detail.aspx',
 wbq:'https://www.wildberries.ru/catalog/363095666/questions?imt=351675859',
 gep:'https://geparamax.com/',geb:'https://geparamax.com/#shoping-link',
 dr:'https://doctorzubareva.store/',blog:'https://doctorzubareva.store/blog/',feed:'https://t.me/doctor_zubareva/6639',
 partner:'https://partner.doctorzubareva.store/promo',video:'https://www.youtube.com/channel/UC573bLncfybTaJefF5sQ8DA',
 choice:'https://t.me/doctor_zubareva/6646',discount:'https://t.me/doctor_zubareva/6640',
 vk:'https://vk.com/doctor_zubareva_lab',ratings:'https://reviews.yandex.ru/shop/doctorzubareva.store',
 wh:'https://www.wildberries.ru/catalog/363095666/feedbacks?imt=351675859',
 yq:'https://market.yandex.ru/card/vitaminy-dlya-pecheni-ademetiks-30-bad-dlya-pecheni/5223106713/question--pochemu-tsena-silno-vyshe-rynochnoi-na-iandekse-1465rub-za-upakovku-na-ozone-i-valdberise-v-raione-1000rub-za-analogichnuiu-upakovku/28986282',
 ut:'https://uteka.ru/product/geparamaks-forte-383258/',doctor:'https://geparamax.com/doctor'
};
const comparisons=[
 ['Адеметикс','На Wildberries спрашивают о составе, на Яндекс Маркете сравнивают цену с Ozon.',
 [['yamform','Яндекс Маркет','ya'],['wb1','Первое фото на Wildberries','wb'],['label','Отзыв о названии товара на Wildberries','wh'],['ruprice','Вопрос о цене','yq'],['wb2','Состав на фото','wb']]],
 ['Гепарамакс Форте','В таблетке те же 400 мг адеметионина. На сайте выбирают продавца, в Telegram получают купоны.',
 [['ge-buy','Где купить «Гепарамакс Форте»','geb'],['ge-loyal','Программа лояльности','gep'],['ge-main','Сайт продукта','gep']]],
 ['Наталья Зубарева','Из Telegram можно перейти на Ozon и Wildberries. Партнёры получают процент с продаж по промокоду.',
 [['zub-brand','Партнёрская программа Dr. Zubareva','partner'],['zub-ozon','Публикация о новинке со ссылкой на Ozon','feed'],['zub-choice','Две ссылки на покупку в одном посте','choice'],['zub-partner','Промокод партнёра и процент от продаж','partner'],['zub-repeat','Предложение для повторной покупки','discount'],['zub-shop','Акция в интернет-магазине','dr']]]
];
const signals=[
 {5:[0,'В поиске по компоненту встречается карточка «Адеметикса».'],9:[2,'Покупатель увидел другое название при проверке кода на упаковке.'],13:[3,'Покупатель сравнивает цену на разных площадках.'],14:[1,'Товар представлен на Wildberries, Ozon и Яндекс Маркете.']},
 {4:[1,'С сайта можно перейти в Telegram за купонами.'],5:[0,'Продукт можно найти через аптечные агрегаторы.'],7:[2,'На сайте есть отдельный раздел для специалистов.','doctor'],9:[0,'На «Ютеке» покупатели оставляют отзывы о продукте.','ut'],12:[2,'Сайт знакомит с продуктом и ведёт к выбору продавца.'],14:[0,'С сайта есть прямые ссылки на Ozon и Wildberries.'],18:[0,'Раздел «Где купить» объединяет онлайн-витрины.'],19:[0,'На сайте представлены интернет-аптеки и сервисы поиска.'],21:[1,'Участникам программы предлагают скидочные купоны.'],22:[2,'Посетитель может задать вопрос через форму на сайте.']},
 {1:[0,'Авторы получают персональные промокоды на покупки в магазине.'],2:[1,'У бренда есть отдельный канал о нутрицевтиках.','video'],3:[1,'На сайте бренда есть ссылка на сообщество во ВКонтакте.','vk'],4:[1,'Анонс нового продукта содержит прямую ссылку на Ozon.'],5:[5,'На сайте можно искать товары и статьи.'],6:[5,'Бренд ведёт блог о питании и нутрицевтиках.','blog'],7:[0,'Бренд приглашает врачей и нутрициологов в партнёрскую программу.'],9:[5,'Покупатели оставляют отзывы о магазине на Яндексе.','ratings'],11:[2,'Рекламная публикация даёт выбор из двух площадок.'],12:[5,'Сайт объединяет каталог товаров, блог и подбор продуктов.'],14:[2,'Покупатель переходит на Ozon или Wildberries прямо из Telegram.'],15:[5,'На сайте есть подписка на рассылку.'],16:[3,'Партнёр получает процент с продаж по своему промокоду.'],17:[3,'Заказы в магазине учитывают по индивидуальным промокодам партнёров.'],18:[5,'Товары можно заказать в интернет-магазине бренда.'],21:[4,'Участникам акции предлагают скидку на следующую покупку.'],22:[5,'Бренд принимает обращения через раздел контактов.']}
];
function shot([file,title,link],extra=''){
 return '<button class="shot '+extra+'" data-img="'+file+'" data-title="'+title+'" data-url="'+(link||'')+'"><img src="assets/'+file+'.webp" alt="'+title+'"><i>'+icon('lens')+'</i></button>'
}
comparisons.forEach(([title,desc,photos],i)=>{
 scenes[i+1].innerHTML='<div class="summary"><small>' +['Наш бренд','Прямой конкурент','Бренд нутрицевтиков Dr. Zubareva'][i]+'</small><h2>'+title+'</h2><p class="lead">'+desc+'</p></div><div class="exhibit"><div class="stack">'+shot(photos[0],'mainshot')+shot(photos[i===0?3:1],'sideshot')+'</div><button class="link gallery" data-gallery="'+i+'">'+photos.length+' '+(photos.length===3?'примера':'примеров')+icon('arr')+'</button></div><div class="mapkey"><span class="star-key"></span>Видно покупателю<button class="link" data-compare>Сравнить бренды '+icon('plus')+'</button></div>'
});
function channelDetail(i){
 if(page===0){pop('<h3>'+channels[i][0]+'</h3><p>'+channels[i][3]+'</p>'+(first.includes(i)?'<button class="link" data-go="8">В коммерческом предложении '+icon('arr')+'</button>':''));return}
 const rec=signals[page-1]?.[i];if(!rec)return;
 let [pic,txt,url]=rec;
 let [src,cap,link]=comparisons[page-1][2][pic];
 if(url&&url!==link)pop('<h3>'+channels[i][0]+'</h3><p>'+txt+'</p>'+external(url));
 else preview(src,txt,link);
}
const examples=[
 ['Публикация','Автор объясняет, как выбрать продукт с адеметионином.','dzena','Статья в Дзене'],
 ['Сайт бренда','Покупатель проверяет состав и выбирает продавца.','layout','Макет сайта'],
 ['Карточка товара','На обложке видны 400 мг и 30 таблеток.','firstb','Обложка карточки']
];
$('.route').innerHTML=examples.map(([title,text,file,cap],i)=>'<article><small>0'+(i+1)+'</small><h3>'+title+'</h3>'+shot([file,cap])+'<p>'+text+'</p></article>').join('');
const tasks=[
 ['Быстрые победы','В первую очередь',[
 ['Карточки','Январь','Сверим описание и фотографии с упаковкой. Сгруппируем запросы и обновим заголовки, характеристики и описания для каждой площадки.','Позиции в поиске, переходы и заказы.'],
 ['Ответы','Январь','Соберём вопросы о составе, цене и упаковке. Согласуем ответы со службой качества и опубликуем их на площадках.','Доля вопросов с ответом и повторные обращения.']]],
 ['Стратегические проекты','Требуют подготовки',[
 ['Сайт','Январь и февраль','Подготовим страницу с документами, составом и ссылками на продавцов. Отследим переходы до карточек.','Переходы к продавцам по источникам.'],
 ['Авторы','Март, апрель и май','Проведём три волны публикаций. Сравним переходы по ссылкам и заказы по промокодам через 7 и 14 дней.','Стоимость перехода и оплаченного заказа.'],
 ['Репутация','Всё полугодие','Соберём упоминания бренда и конкурентов в открытом интернете. Раз в месяц разберём причины изменений и согласуем действия.','Индексы тональности и причины негатива.']]],
 ['Поддерживающие задачи','Параллельно с запуском',[
 ['Сообщества','Февраль','Оформим ВКонтакте, ОК и Telegram. Закрепим ответы на основные вопросы и ссылки на сайт.','Подписки и переходы на сайт.'],
 ['Обложки','Февраль','Сравним три варианта при сопоставимых ценах и наличии. Проверим, какой чаще приводит к заказу.','Доля переходов из выдачи и заказов из карточки.']]],
 ['Отложенные возможности','После первых результатов',[
 ['Новые магазины','Апрель, май и июнь','Оценим спрос, условия площадок и прибыль на заказ. Подадим две онлайн-заявки и проверим статус размещения.','Доступность товара и прибыль на заказ.'],
 ['Повтор публикаций','Июнь','Сопоставим расходы на публикации с заказами. Выберем форматы, которые стоит повторить в следующем квартале.','Стоимость оплаченного заказа.']]]
];
$('#zones').innerHTML=tasks.map(([q,sub,items],i)=>'<div class="zone z'+i+'"><h3>'+q+'</h3><div>'+items.map(([t],j)=>'<button data-task="'+i+','+j+'">'+t+'</button>').join('')+'</div></div>').join('');
function selectTask(key){
 const [i,j]=key.split(','),[title,time,action,metric]=tasks[i][2][j];
 $$('[data-task]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.task===key)));
 $('#task').innerHTML='<small>'+time+'</small><h3>'+title+'</h3><p>'+action+'</p><div class="metric"><small>Что измерим</small><p>'+metric+'</p></div>'
}
selectTask('0,0');
const offers=[
 ['Репутация и конкуренты','6 месяцев',[80,80,80,80,80,80],'Отслеживаем упоминания бренда и конкурентов в открытом интернете. Разделяем их на позитивные, нейтральные и негативные. Готовим ответы.','Ежемесячный отчёт покажет динамику индексов, источники проблем, причины и план действий.'],
 ['Аудит, SEO и дизайн карточек','3 площадки',[60,50,0,0,0,0],'Для Ozon, Wildberries и Яндекс Маркета соберём запросы, сгруппируем их и подготовим семантическое ядро. Обновим заголовки, характеристики и описания под поиск каждой площадки.','Две галереи для Ozon и тест трёх обложек. Сравним позиции, показы, переходы, добавления в корзину и заказы.'],
 ['Сайт на русском языке','1 страница',[60,60,0,0,0,0],'В январе подготовим структуру и дизайн. В феврале сверстаем, проверим и запустим сайт. Оплата по 60 000 ₽ за каждый этап.','Соберём фотографии, состав, документы и ответы. Покажем, где купить товар. Измерим переходы к каждому продавцу.'],
 ['Соцсети и Дзен','40 статей',[0,145,160,160,160,160],'С февраля выпускаем 8 статей в месяц и 3 поста в неделю для ВКонтакте, ОК и Telegram. Это 9 размещений в неделю. С марта добавляем видео.','Сравним охваты, подписки и переходы на сайт из каждого канала.'],
 ['Работа с авторами','3 волны',[0,0,95,95,95,0],'С марта по май подбираем врачей и блогеров, договариваемся о публикациях и координируем выпуск.','Через 7 и 14 дней сравним переходы и заказы по промокодам. Гонорары согласуем отдельно.'],
 ['Новые онлайн-магазины','2 заявки',[0,0,0,60,60,60],'Оценим спрос, посещаемость, комиссии и маржу. Подадим заявки на две площадки, сопроводим регистрацию и подготовим карточки.','Проверим статус размещения и наличие. После запуска сравним оплаченные заказы и прибыль на заказ.']
];
const total=row=>row.reduce((x,y)=>x+y,0);
const months=['Янв','Фев','Мар','Апр','Май','Июн'],monthly=months.map((_,j)=>total(offers.map(o=>o[2][j])));
if(total(monthly)!==1960||total(monthly)-total(offers[2][2])!==1840)throw Error('Смета расходится');
$('#offers').innerHTML=offers.map(([a,b,c],i)=>'<button data-offer="'+i+'"><span>'+a+'</span><small>'+b+'</small><b>'+money(total(c)*1000)+' ₽</b>'+icon('plus')+'</button>').join('');
const rows=(a,b)=>'<tr><th>'+a+'</th>'+[...b,total(b)].map(v=>'<td>'+(v?money(v):'–')+'</td>').join('')+'</tr>';
$('#bill').onclick=()=>pop('<h3>Смета на полгода</h3><p>Стоимость работ, тыс. ₽</p><div class="months">'+months.map((m,i)=>'<button data-month="'+i+'" aria-pressed="'+(i===0)+'">'+m+'</button>').join('')+'</div><div class="table"><table data-month-view="0"><thead><tr><th>Направление</th>'+months.concat('Итого').map(m=>'<th>'+m+'</th>').join('')+'</tr></thead><tbody>'+offers.map(([a,b,c])=>rows(a,c)).join('')+rows('Всего',monthly)+'</tbody></table></div>','wide');
const coreLabels=['Название','Состав','Категория','Покупка'];
const examplesQ=['адеметионин','БАД для печени','адеметионин 400 мг','Адеметикс'];
const allQueries=queries.flat(1).flatMap(g=>g[1]);
$('#clouds').insertAdjacentHTML('beforeend',examplesQ.map((q,i)=>'<button data-query="'+[0,2,0,0][i]+'"><strong>'+money(allQueries.find(a=>a[0]==q)[1])+'</strong>«'+q+'»</button>').join(''));
function core(i=0){
 pop('<h3>100 поисковых запросов</h3><p>Яндекс Вордстат, Россия, 16 ноября — 15 декабря 2026</p><div class="groups">'+coreLabels.map((t,j)=>'<button data-group="'+j+'">'+t+'</button>').join('')+'</div><div id="qtable"></div>','wide');
 group(i);
}
function group(i){
 $$('[data-group]').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
 $('#qtable').innerHTML=queries[i].map(([label,rows])=>'<div><h4>'+label+'</h4>'+rows.map(([t,n])=>'<div class="qrow"><span>'+t+'</span><b>'+money(n)+'</b></div>').join('')+'</div>').join('')
}
$('#core').onclick=()=>core();
$('#share').onclick=()=>{
 pop('<h3>Доля продаж на Ozon</h3><p>Сравним продажи «Адеметикса» и всей категории за один месяц в упаковках.</p><div class="calc"><label>Адеметикс<input id="sold" type="number" min="0" step="1" inputmode="numeric" placeholder="Упаковок"></label><label>Все БАДы с адеметионином<input id="market" type="number" min="1" step="1" inputmode="numeric" placeholder="Упаковок"></label></div><output id="result" aria-live="polite">— %</output><p>После обновления карточки сравним долю с предыдущим месяцем.</p>');
 function calculate(){
  let a=$('#sold').valueAsNumber,b=$('#market').valueAsNumber;
  $('#result').textContent=Number.isNaN(a)||Number.isNaN(b)?'— %':!Number.isSafeInteger(a)||!Number.isSafeInteger(b)||a<0||b<=0?'Проверьте количество упаковок':a>b?'Продажи бренда превышают продажи категории':(a>0&&a/b<.000001?'< 0,0001':(a/b*100).toLocaleString('ru-RU',{maximumFractionDigits:4}))+' %'
 }
 $('#sold').oninput=$('#market').oninput=calculate;
};

function compareAll(){
 let html='<h3>Где покупатель встречает бренд</h3><div class="triptych">';
 comparisons.forEach(([title],i)=>{
  let stars=lit[i+1],xy=n=>[channels[n][1]*3.52+9,channels[n][2]*1.86+9];
  html+='<button data-go="'+(i+1)+'"><svg viewBox="0 0 370 209" aria-hidden="true">';
  for(let [a,b] of edges)html+='<path d="M'+xy(a)+'L'+xy(b)+'" stroke="#718bcc42" stroke-width="1"/>';
  for(let path of routes[i+1])html+='<path d="M'+path.map(xy).join('L')+'" stroke="#8fbbff" stroke-width="1.45"/>';
  channels.forEach((c,j)=>{let [x,y]=xy(j);html+='<circle cx="'+x+'" cy="'+y+'" r="'+(stars.includes(j)?3.6:1.55)+'" class="'+(stars.includes(j)?'on':'off')+'"/>'});
  html+='</svg><h4>'+title+'</h4><p>'+['Карточки и отзывы','Сайт и программа лояльности','Блог, магазин и партнёры'][i]+'</p></button>'
 });
 pop(html+'</div>','wide')
}
$('#track').onclick=()=>pop('<h3>Что привело к покупке</h3><p>По меткам на ссылках увидим, из каких публикаций люди пришли на сайт и к какому продавцу перешли.</p><p>Заказы по промокодам сверим со статистикой площадок через 7 и 14 дней. Сравним стоимость заказа у разных авторов.</p><h4>Что изменилось на витрине</h4><p>Для каждого запроса сравним позицию товара, показы, переходы в карточку, добавления в корзину и заказы до и после обновления.</p>');
function pop(html,cls=''){
 dialog.className=cls;inside.innerHTML=html;dialog.setAttribute('aria-label',inside.querySelector('h3,p,figcaption')?.textContent||'Подробности');
 if(!dialog.open)dialog.showModal();inside.scrollTop=0;$('#close').focus({preventScroll:true})
}
const external=key=>refs[key]?'<a class="link" href="'+refs[key]+'" target="_blank" rel="noopener noreferrer">Открыть источник '+icon('arr')+'</a>':'';
function preview(src,title,url,controls=''){
 pop('<figure><div class="frame"><img alt="'+title+'" src="assets/'+src+'.webp"></div><figcaption>'+title+'</figcaption></figure><div class="tools">'+controls+external(url)+'</div>','photo');
}
let gal=-1,pic=0;
function gallery(g,k){
 const photos=g===3?[['firstb','Дозировка на обложке'],['firsta','Обложка с акцентом на бренд'],['firstc','Вариант с акцентом на упаковку'],['cardtwo','Состав на одну таблетку'],['cardthree','Форма выпуска']]:comparisons[g][2];gal=g;pic=(k+photos.length)%photos.length;
 let [src,title,url]=photos[pic];preview(src,title,url,'<div class="pager"><button data-delta="-1" aria-label="Предыдущий скриншот">'+icon('arr')+'</button><span>'+slug(pic+1)+' / '+slug(photos.length)+'</span><button data-delta="1" aria-label="Следующий скриншот">'+icon('arr')+'</button></div>')
}
const getIndex=()=>M.max(0,M.min(9,parseInt(location.hash.slice(1),10)-1||0));
function show(i){
 if(i<0||i>9)return;
 const oldMap=$("#map").getBoundingClientRect();
 if(dialog.open)dialog.close();
 prevPage=page;page=i;focusBase=false;$('#focus').setAttribute('aria-pressed','false');$('#focus').childNodes[1].nodeValue='С чего начнём ';
 document.body.dataset.page=i;document.body.classList.toggle('compare-view',i>0&&i<4);
 scenes.forEach((s,j)=>{s.hidden=j!==i;s.setAttribute('aria-label',titles[j])});
 $('#counter').innerHTML=slug(i+1)+' <i>/</i> 10';$('#prev').disabled=i===0;
 $('#next').title=i===9?'К началу':'Далее';$('#next').setAttribute('aria-label',$('#next').title);
 $$('nav button').forEach((b,j)=>b.setAttribute('aria-current',j===i?'step':'false'));
 $('#notice').textContent=(i+1)+' из 10. '+titles[i];
 if(location.hash!=='#'+(i+1))history.replaceState(null,'','#'+(i+1));
 reflectMap();fit();
 if(!reduced.matches&&i!==prevPage){
  if(prevPage<4&&i<4&&oldMap.width>0&&!mobile()){
   let next=$('#map').getBoundingClientRect();let dx=(oldMap.left+oldMap.width/2-next.left-next.width/2)/scale,dy=(oldMap.top+oldMap.height/2-next.top-next.height/2)/scale;
   $('#map').animate([{transform:'translate('+dx+'px,'+dy+'px) scale('+oldMap.width/next.width+','+oldMap.height/next.height+')',opacity:.25},{transform:'none',opacity:1}],{duration:900,easing:'cubic-bezier(.16,.68,.14,1)'})
  }
  scenes[i].animate([{opacity:0,transform:'perspective(1400px) translateZ(-70px) translateY(14px)'},{opacity:1,transform:'none'}],{duration:590,easing:'cubic-bezier(.15,.7,.18,1)'});
 }
}
$('#focus').onclick=()=>{focusBase=!focusBase;$('#focus').setAttribute('aria-pressed',focusBase);$('#focus').childNodes[1].nodeValue=focusBase?'Все инструменты ':'С чего начнём ';$('#map').classList.toggle('dim',focusBase);paint(performance.now())};
$('nav').innerHTML=titles.map((t,i)=>'<button title="'+t+'" aria-label="'+t+'" data-go="'+i+'"></button>').join('');
$('#contents').onclick=()=>pop('<h3>Адеметикс в России</h3><div class="toc">'+titles.map((t,i)=>'<button data-go="'+i+'"><small>'+slug(i+1)+'</small>'+t+'</button>').join('')+'</div>','wide');
$('#home').onclick=()=>show(0);$('#prev').onclick=()=>show(page-1);$('#next').onclick=()=>show((page+1)%10);
$('#full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('#full').hidden=true}};
if(!document.fullscreenEnabled)$('#full').hidden=true;
$('#close').onclick=()=>dialog.close();dialog.addEventListener('close',()=>{gal=-1;inside.innerHTML=''});
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
document.addEventListener('click',e=>{
 let button=e.target.closest('button');if(!button)return;let d=button.dataset;
 if(d.go!=null)show(+d.go);
 if(d.task)selectTask(d.task);
 if(d.month!=null){
  $('table').dataset.monthView=d.month;
  $$('[data-month]').forEach(n=>n.setAttribute('aria-pressed',String(n===button)))
 }
 if(d.compare!=null)compareAll();
 if(d.query)core(+d.query);
 if(d.group)group(+d.group);
 if(d.offer){
  let [title,count,row,txt,metric]=offers[+d.offer];
  pop('<small>'+count+' &nbsp; / &nbsp; '+money(total(row)*1000)+' ₽</small><h3>'+title+'</h3><p>'+txt+'</p><p>'+metric+'</p>')
 }
 if(d.gallery)gallery(+d.gallery,0);
 if(d.delta)gallery(gal,pic+Number(d.delta));
 if(d.img){
  let host=button.closest('.exhibit');
  if(d.img==='wb-detail'){
   pop('<h3>Wildberries</h3><div class="detail"><img src="assets/wb1.webp" alt="Тридцать таблеток"><div><small>Описание</small><img src="assets/wb-fragment.webp" alt="Удобная форма в виде капсул"><small>Форма выпуска</small><img src="assets/wb-form.webp" alt="Капсулы или таблетки"></div></div>'+external('wb'),'wide')
  }else if(d.img==='firstb')gallery(3,0);else if(host){let idx=+host.querySelector('[data-gallery]').dataset.gallery;gallery(idx,comparisons[idx][2].findIndex(x=>x[0]===d.img))}
  else preview(d.img,d.title,d.url||(d.img.startsWith('wb')?'wb':d.img==='yamform'?'ya':''))
 }
});
document.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey||e.target.matches("input"))return;
 let k=e.key;if(dialog.open){
  if(gal>=0&&['ArrowRight','ArrowLeft'].includes(k))gallery(gal,pic+(k==='ArrowRight'?1:-1));return
 }
 if(k===' '&&e.target.closest('button,a')&&e.target.matches(':focus-visible'))return;
 if(['ArrowRight','ArrowDown','PageDown',' '].includes(k)){e.preventDefault();show(page+1)}
 if(['ArrowLeft','ArrowUp','PageUp'].includes(k)){e.preventDefault();show(page-1)}
 if(k==='Home')show(0);if(k==='End')show(9);if(e.code==='KeyF')$('#full').click();
});
let wheel=0,last=0,lock=0;
addEventListener('wheel',e=>{
 if(dialog.open||e.ctrlKey)return;
 let now=performance.now();if(now-last>180)wheel=0;last=now;
 if(now<lock)return;wheel+=Math.abs(e.deltaY)>Math.abs(e.deltaX)?e.deltaY:e.deltaX;
 if(Math.abs(wheel)>=55){show(page+M.sign(wheel));wheel=0;lock=now+800}
},{passive:true});
let start;
addEventListener('touchstart',e=>start=e.touches.length===1?e.touches[0]:null,{passive:true});
addEventListener('touchend',e=>{if(!start)return;let dx=start.clientX-e.changedTouches[0].clientX,dy=start.clientY-e.changedTouches[0].clientY;
 if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.3){if(!dialog.open)show(page+M.sign(dx));else if(gal>=0)gallery(gal,pic+M.sign(dx))}start=null},{passive:true});
addEventListener('hashchange',()=>show(getIndex()));show(getIndex());
document.fonts.ready.then(fit);
