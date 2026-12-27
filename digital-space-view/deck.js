'use strict';
const titles=['Диджитал-маркетинг 2027','Адеметикс','Гепарамакс Форте','Наталья Зубарева','Поисковый спрос','Карточка глазами покупателя','Адеметикс через полгода','Приоритеты','Коммерческое предложение','Что нужно для старта'];
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const slug=n=>String(n).padStart(2,'0');
const money=n=>n.toLocaleString('ru-RU');
const scenes=$$('section'),dialog=$('#modal'),inside=$('#inside');
const comparisons=[
 ['Адеметикс','На маркетплейсах покупатели уточняют состав и сравнивают цены.',
 [['yamform','Яндекс Маркет','ya'],['wb1','Первое фото на Wildberries','wb'],['label','Отзыв о названии товара на Wildberries','wh'],['ruprice','Вопрос о цене','yq'],['wb2','Состав на фото','wb']]],
 ['Гепарамакс Форте','На сайте выбирают продавца, а в Telegram получают купоны.',
 [['ge-buy','Где купить «Гепарамакс Форте»','geb'],['ge-loyal','Программа лояльности','gloy'],['ge-main','Сайт продукта','gep']]],
 ['Наталья Зубарева','Из Telegram ведут ссылки на Ozon и WB. Авторы получают процент с заказов.',
 [['zub-brand','Партнёрская программа Dr. Zubareva','partner'],['zub-ozon','Публикация о новинке со ссылкой на Ozon','feed'],['zub-choice','Две ссылки на покупку в одном посте','choice'],['zub-partner','Промокод партнёра и процент от продаж','partner'],['zub-repeat','Предложение для повторной покупки','discount'],['zub-shop','Акция в интернет-магазине','dr'],['zubwb1','Обложка «Магний+» на Wildberries','dwb']]]
];
function shot([file,title,link],extra=''){
 return '<button class="shot '+extra+'" data-img="'+file+'" data-title="'+title+'" data-url="'+(link||'')+'"><img loading="lazy" src="assets/'+file+'.webp" alt="'+title+'"><i>'+icon('lens')+'</i></button>'
}
comparisons.forEach(([title,desc,photos],i)=>{
 const period=i?'<div class="sky-period"><span>'+['','Прямой конкурент','Нутрицевтики Dr. Zubareva'][i]+'</span></div>':'<div class="sky-period"><span class="chosen">Сейчас</span><i></i><button data-go="6">Через полгода '+icon('arr')+'</button></div>';
 const thumbnails=[photos[0],photos[i===0?3:1]].map(([file])=>'<img alt="" loading="lazy" src="assets/'+file+'.webp">').join('');
 const galleryButton='<button class="link gallery" data-gallery="'+i+'"><span class="proof-strip">'+thumbnails+'</span>'+photos.length+' '+(photos.length===3?'примера':'примеров')+icon('arr')+'</button>';
 const stats='<div class="sky-total"><b>'+branchCount(i+1)+'</b> из '+branches.length+' направлений</div>';
 const actions='<div class="sky-actions">'+galleryButton+'<button class="link" data-compare>Сравнить бренды '+icon('plus')+'</button></div>';
 const links='<div class="brand-links">'+leads[i].map(brandLink).join('')+'<button class="link" data-dir="'+i+'">Все ссылки '+icon('plus')+'</button></div>';
 scenes[i+1].innerHTML='<div class="sky-center">'+period+'<h2>'+title+'</h2>'+stats+'<p class="sky-line">'+desc+'</p>'+actions+'</div>'+links
});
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
 ['Сайт','1 страница',[60,60,0,0,0,0],'В январе подготовим структуру и дизайн. В феврале сверстаем, проверим и запустим сайт.','Соберём фотографии, состав, документы и ответы. Покажем, где купить товар. Измерим переходы к каждому продавцу.'],
 ['Соцсети и Дзен','40 статей',[0,145,160,160,160,160],'С февраля выпускаем 8 статей в месяц и 3 поста в неделю для ВКонтакте, ОК и Telegram. Это 9 размещений в неделю. С марта добавляем видео.','Сравним охваты, подписки и переходы на сайт из каждого канала.'],
 ['Работа с авторами','3 волны',[0,0,95,95,95,0],'С марта по май подбираем врачей и блогеров, договариваемся о публикациях и координируем выпуск.','Через 7 и 14 дней сравним переходы и заказы по промокодам. Гонорары согласуем отдельно.'],
 ['Новые онлайн-магазины','2 заявки',[0,0,0,60,60,60],'Оценим спрос, посещаемость, комиссии и маржу. Подадим заявки на две площадки, сопроводим регистрацию и подготовим карточки.','Проверим статус размещения и наличие. После запуска сравним оплаченные заказы и прибыль на заказ.']
];
const total=row=>row.reduce((x,y)=>x+y,0);
const months=['Янв','Фев','Мар','Апр','Май','Июн'],monthly=months.map((_,j)=>total(offers.map(o=>o[2][j])));
if(total(monthly)!==1960||total(monthly)-total(offers[2][2])!==1840)throw Error('Смета расходится');
const ganttNames=['Репутация и конкуренты','Аудит и SEO карточек','Сайт','Соцсети и Дзен','Авторы','Новые онлайн-магазины'];
const ganttMarks=['Мониторинг и ответы','Заголовки и обложки','Дизайн и запуск','Статьи, посты и видео','Три волны публикаций','Две заявки'];
const ganttRow=(o,i)=>{
 let [title,count,vals]=o,start=vals.findIndex(Boolean),len=vals.filter(Boolean).length;
 return '<button class="g-row" aria-label="'+title+'" data-offer="'+i+'"><span>'+ganttNames[i]+icon('plus')+'</span><div class="g-weeks"><i style="grid-column:'+(start+1)+' / span '+len+'"><em>'+ganttMarks[i]+'</em></i></div></button>'
};
$('#timeline').innerHTML='<div class="g-row g-top"><span>Направление</span><div class="g-weeks">'+months.map(t=>'<b>'+t+'</b>').join('')+'</div></div>'+offers.map(ganttRow).join('')+'<div class="g-row g-total"><span>Всего, тыс. ₽</span><div class="g-weeks">'+monthly.map(n=>'<b>'+n+'</b>').join('')+'</div></div>';
const rows=(a,b)=>'<tr><th>'+a+'</th>'+[...b,total(b)].map(v=>'<td>'+(v?money(v):'–')+'</td>').join('')+'</tr>';
$('#bill').onclick=()=>pop('<h3>Смета на полгода</h3><p>Стоимость работ, тыс. ₽</p><div class="months">'+months.map((m,i)=>'<button data-month="'+i+'" aria-pressed="'+(i===0)+'">'+m+'</button>').join('')+'</div><div class="table"><table data-month-view="0"><thead><tr><th>Направление</th>'+months.concat('Итого').map(m=>'<th>'+m+'</th>').join('')+'</tr></thead><tbody>'+offers.map(([a,b,c])=>rows(a,c)).join('')+rows('Всего',monthly)+'</tbody></table></div>','wide');
const coreLabels=['Название','Состав','Категория','Покупка'];
const examplesQ=['адеметионин','БАД для печени','адеметионин 400 мг','Адеметикс'];
const allQueries=queries.flat(1).flatMap(g=>g[1]);
const frequency=q=>allQueries.find(([term])=>term===q)[1];
const brandDemand=frequency('Адеметикс');
const percent=(part,whole)=>(part/whole*100).toLocaleString('ru-RU',{minimumFractionDigits:2,maximumFractionDigits:2})+' %';
const queryTotal=total(allQueries.map(r=>r[1])),brandTotal=total(allQueries.filter(([q])=>/адеметикс/i.test(q)).map(r=>r[1]));
sizeVolumes();
$('#clouds').insertAdjacentHTML('beforeend',examplesQ.map((q,i)=>'<a class="word" href="'+esc(wordURL(q))+'" target="_blank" rel="noopener noreferrer" aria-label="Вордстат, '+esc(q)+'"><strong>'+money(frequency(q))+'</strong><span>«'+q+'» <i>↗</i></span><em>'+(i<3?'«Адеметикс» — <b>'+percent(brandDemand,frequency(q))+'</b>':'Запрос по бренду')+'</em></a>').join(''));
function core(i=0){
 pop('<h3>100 поисковых запросов</h3><p>Яндекс Вордстат, Россия, 16 ноября — 15 декабря 2026</p><div class="groups">'+coreLabels.map((t,j)=>'<button data-group="'+j+'">'+t+'</button>').join('')+'</div><div id="qtable"></div>','wide');
 group(i);
}
function group(i){
 $$('[data-group]').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
 $('#qtable').innerHTML=queries[i].map(([label,rows])=>'<div><h4>'+label+'</h4>'+rows.map(([t,n])=>'<a class="qrow" target="_blank" rel="noopener noreferrer" href="'+esc(wordURL(t))+'"><span>'+esc(t)+' <i>↗</i></span><b>'+money(n)+'</b></a>').join('')+'</div>').join('')
}
$('#core').onclick=()=>core();
function proportions(){
 let rows=examplesQ.slice(0,3).map(q=>[q,frequency(q)]);
 pop('<h3>Спрос на «Адеметикс»</h3><p>'+href(wordURL('Адеметикс'),'99 запросов по бренду')+' за месяц в Яндексе</p><div class="ratios">'+rows.map(([q,n])=>'<div>'+href(wordURL(q),q)+'<span>'+brandDemand+' ÷ '+money(n)+'</span><b>'+percent(brandDemand,n)+'</b></div>').join('')+'</div><h4>Доля брендовых фраз в сумме частот по 100 запросам</h4><div class="r-total"><span>'+money(brandTotal)+' из '+money(queryTotal)+'</span><strong>'+percent(brandTotal,queryTotal)+'</strong></div><button class="link" data-query="0">Открыть все запросы '+icon('arr')+'</button>','wide')
}
$('#share').onclick=proportions;

$('#track').onclick=()=>pop('<h3>Что привело к покупке</h3><p>По меткам на ссылках увидим, из каких публикаций люди пришли на сайт и к какому продавцу перешли.</p><p>Заказы по промокодам сверим со статистикой площадок через 7 и 14 дней. Сравним стоимость заказа у разных авторов.</p><h4>Что изменилось на витрине</h4><p>Для каждого запроса сравним позицию товара, показы, переходы в карточку, добавления в корзину и заказы до и после обновления.</p>');
function recordOverlay(){
 if(viewState)return;
 const path=inside.querySelector('[data-details]')?'area/'+inside.querySelector('[data-details]').dataset.details:
  inside.querySelector('.directory')?'links':
  inside.querySelector('.platform-grid')?'compare'+(inside.querySelector('.platform-grid').dataset.view==='social'?'':'/'+inside.querySelector('.platform-grid').dataset.view):inside.querySelector('#find-star')?'all':
  inside.querySelector('.ratios')?'share':inside.querySelector('#qtable')?'core':
  inside.querySelector('.proof-detail')?'cards':inside.querySelector('.copy-plan')?'structure':
  inside.querySelector('.table')?'bill':
  inside.querySelector('.pager')&&page>0&&page<4?'photos/'+(pic+1):
  inside.querySelector('.pager')&&page===5&&gal>=5?['reference','mishido','design'][gal-5]+'/'+(pic+1):
  page===6&&inside.querySelector('h3')?.textContent==='Что привело к покупке'?'track':'';
 const h=page===6&&!path?futureHash():'#'+(page+1)+(path?'/'+path:'');
 if(h!==location.hash)history.replaceState(null,'',h)
}
function pop(html,cls=''){
 dialog.className=cls;inside.innerHTML=html;dialog.setAttribute('aria-label',inside.querySelector('h3,p,figcaption')?.textContent||'Подробности');
 if(!dialog.open)dialog.showModal();recordOverlay();inside.scrollTop=0;$('#close').focus({preventScroll:true})
}
const external=key=>refs[key]?'<a class="link" href="'+refs[key]+'" target="_blank" rel="noopener noreferrer">Открыть источник '+icon('arr')+'</a>':'';
function preview(src,title,url,controls=''){
 pop('<figure><div class="frame"><img alt="'+title+'" src="assets/'+src+'.webp"></div><figcaption>'+title+'</figcaption></figure><div class="tools">'+controls+external(url)+'</div>','photo');
}
let gal=-1,pic=0;
function gallery(g,k){
 const photos=g>=4?proofSets[g-4]:g===3?[['firstb','Дозировка на обложке'],['firsta','Обложка с акцентом на бренд'],['firstc','Вариант с акцентом на упаковку'],['cardtwo','Состав на одну таблетку'],['cardthree','Форма выпуска']]:comparisons[g][2];gal=g;pic=(k+photos.length)%photos.length;
 let [src,title,url]=photos[pic];preview(src,title,url,'<div class="pager"><button data-delta="-1" aria-label="Предыдущий скриншот">'+icon('arr')+'</button><span>'+slug(pic+1)+' / '+slug(photos.length)+'</span><button data-delta="1" aria-label="Следующий скриншот">'+icon('arr')+'</button></div>')
}
const proofSets=[
 [['yamform','Яндекс Маркет. В заголовке капсулы, на фото и в характеристиках таблетки.','ya'],['wb1','Wildberries. На обложке указано 30 таблеток.','wb'],['wb-fragment','Wildberries. Фрагмент описания','wb'],['wb-form','Wildberries. Форма выпуска','wb']],
 [['zubwb1','На Wildberries у карточки больше 116 тысяч оценок. Крупно показаны название, дозировка и число капсул.','dwb'],['zubwb2','Второй кадр знакомит с компонентами. Портрет показывает масштаб банки.','dwb'],['zubwb3','Состав вынесен в таблицу. Уточняем, на какую порцию приведены значения.','dwb'],['zubwb7','Документы вынесены в отдельный кадр.','dwb'],['zubwb8','Покупатель может рассмотреть этикетку со всех сторон.','dwb']],
 [['mishwb1','На первом фото раздельно показаны количество капсул, масса соединения и самого компонента.','mishido'],['mishwb2','Сопоставление по строкам удобно для чтения с телефона.','mishido']],
 [['firstb','Сразу видны 400 мг на таблетку и 30 таблеток в упаковке.'],['cardtwo','Второй кадр объясняет состав.'],['cardthree','Данные о форме выпуска и количестве собраны вместе.'],['firsta','Обложка с акцентом на марку.'],['firstc','Вариант с акцентом на упаковку.']]
];
const designs=[
 ['Адеметикс сейчас','На фото 30 таблеток. В описании Wildberries остались капсулы.','wb1'],
 ['Dr. Zubareva','Крупную банку легко узнать в выдаче. Рядом видны название и число капсул.','zubwb1'],
 ['MISHIDO','Отдельно указаны масса цитрата и количество калия в порции.','mishwb1'],
 ['Наш вариант','В выдаче видны компонент, 400 мг на таблетку и 30 таблеток в упаковке.','firstb']
];
$('#design-grid').innerHTML=designs.map(([name,cap,img],i)=>'<article><h3>'+name+'</h3><button data-proof="'+i+'" class="design-picture"><img loading="lazy" src="assets/'+img+'.webp" alt="'+name+'">'+(!i?'<div class="snippet"><small>Описание Wildberries</small><img loading="lazy" alt="Удобная форма в виде капсул" src="assets/wb-fragment.webp"></div>':'')+'<i>'+icon('lens')+'</i></button><p>'+cap+'</p><div class="source-row">'+[brandLink('wb:WB')+brandLink('ya:Маркет'),brandLink('dwb:Wildberries'),brandLink('mishido:Wildberries'),'<button data-proof="3">Галерея '+icon('plus')+'</button>'][i]+'</div></article>').join('');
function inspectProof(i){
 if(i===0){
  pop('<h3>На фото таблетки, в тексте капсулы</h3><div class="proof-detail"><div><h4>Wildberries</h4><div class="proof-pair"><button data-img="wb1" data-title="На обложке указано 30 таблеток"><img src="assets/wb1.webp" alt="30 таблеток"></button><div><small>Описание</small><img src="assets/wb-fragment.webp" alt="Удобная форма в виде капсул"><small>Форма выпуска</small><img src="assets/wb-form.webp" alt="капсулы/таблетки"></div></div><p>На фото 30 таблеток, а в описании указаны капсулы.</p>'+brandLink('wb:Карточка товара')+'</div><div><h4>Яндекс Маркет</h4><button data-img="yamform" data-title="Карточка Адеметикса на Яндекс Маркете"><img src="assets/yamform.webp" alt="30 капсул в названии и таблетка в характеристиках"></button><p>В названии указаны «30 капсул», в характеристиках — «таблетка».</p>'+brandLink('ya:Карточка товара')+'</div></div>','wide proofs-dialog');return
 }
 gallery(i+4,0)
}
$('#checklist').onclick=()=>pop('<h3>От запроса до выбора упаковки</h3><div class="copy-plan"><h4>Заголовок для поиска</h4><p>Адеметионин 400 мг с витаминами B9 и B12, Адеметикс, 30 таблеток</p><h4>Обложка для покупателя</h4><p>Покажем упаковку и три ответа крупно. Что внутри? Сколько в таблетке? Сколько таблеток в упаковке?</p><h4>Характеристики и фильтры</h4><p>В каждой карточке укажем одну форму выпуска, 30 таблеток и состав на одну таблетку. Сверим единицы и значения с документами.</p><h4>Галерея и описание</h4><p>Покажем этикетку, состав и документы. Ответим на вопросы о названии и упаковке. Сравним переходы и заказы по трём вариантам обложки.</p></div><div class="detail-links"><button class="link" data-proof="0">Скриншоты карточек '+icon('plus')+'</button><button class="link" data-proof="3">Макеты '+icon('plus')+'</button></div>','wide');

const getIndex=()=>M.max(0,M.min(9,parseInt(location.hash.slice(1),10)-1||0));
function show(i,readLink=false){
 if(i<0||i>9)return;
 releaseNode(false);
 if(document.activeElement?.matches('#nodes .node'))document.activeElement.blur();
 if(dialog.open){gal=-1;dialog.close();}
 prevPage=page;page=i;focusBase=false;$('#focus').setAttribute('aria-pressed','false');$('#focus').childNodes[1].nodeValue='С чего начнём ';
 document.body.dataset.page=i;
 scenes.forEach((s,j)=>{s.hidden=j!==i;s.setAttribute('aria-label',titles[j])});
 for(const image of scenes[i].querySelectorAll('img[loading="lazy"]')){
  if(!image.closest('[hidden]'))image.loading='eager'
 }
 $('#counter').innerHTML=slug(i+1)+' <i>/</i> 10';$('#prev').disabled=i===0;
 $('#next').title=i===9?'К началу':'Далее';$('#next').setAttribute('aria-label',$('#next').title);
 $$('nav button').forEach((b,j)=>b.setAttribute('aria-current',j===i?'step':'false'));
 $('#notice').textContent=(i+1)+' из 10. '+titles[i];
 if(!readLink&&location.hash!=='#'+(i+1))history.replaceState(null,'','#'+(i+1));
 resetFuture();reflectMap();fit();document.dispatchEvent(new Event('page-shown'));
 if(!reduced.matches&&i!==prevPage&&!mapPage()){
  scenes[i].animate([{opacity:0,transform:'perspective(1400px) translateZ(-70px) translateY(14px)'},{opacity:1,transform:'none'}],{duration:590,easing:'cubic-bezier(.15,.7,.18,1)'});
 }
}
$('#focus').onclick=()=>{releaseNode(false);focusBase=!focusBase;toggleSky();seedSky();history.replaceState(null,'',focusBase?'#1/plan':'#1')};
$('nav').innerHTML=titles.map((t,i)=>'<button title="'+t+'" aria-label="'+t+'" data-go="'+i+'"></button>').join('');
$('#contents').onclick=()=>pop('<h3>Адеметикс в России</h3><div class="toc">'+titles.map((t,i)=>'<button data-go="'+i+'"><small>'+slug(i+1)+'</small>'+t+'</button>').join('')+'</div>','wide');
$('#home').onclick=()=>show(0);$('#prev').onclick=()=>show(page-1);$('#next').onclick=()=>show((page+1)%10);
$('#full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('#full').hidden=true}};
if(!document.fullscreenEnabled)$('#full').hidden=true;
$('#close').onclick=()=>dialog.close();dialog.addEventListener('close',()=>{
 if(dialog.open)return;
 gal=-1;inside.replaceChildren();
 if(!viewState&&location.hash.includes('/'))history.replaceState(null,'',nodeHash());
});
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
 if(d.proof!=null)inspectProof(+d.proof);
 if(d.query)core(+d.query);
 if(d.group)group(+d.group);
 if(d.area!=null){explainArea(+d.area);return}
 if(d.offer){
  let [title,count,row,txt,metric]=offers[+d.offer];
  pop('<small>'+count+'</small><h3>'+title+'</h3><p>'+txt+'</p><p>'+metric+'</p>')
 }
 if(d.gallery)gallery(+d.gallery,0);
 if(d.delta)gallery(gal,pic+Number(d.delta));
 if(d.img){
  if(d.img==='firstb')gallery(3,0);
  else preview(d.img,d.title,d.url||(d.img.startsWith('wb')?'wb':d.img==='yamform'?'ya':''))
 }
});
document.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey||e.target.matches("input"))return;
 let k=e.key;if(dialog.open){
  if(gal>=0&&['ArrowRight','ArrowLeft'].includes(k))gallery(gal,pic+(k==='ArrowRight'?1:-1));return
 }
 if(k===' '&&e.target.closest('button,a')&&e.target.matches(':focus-visible'))return;
 if(k==='Escape'&&pinned){releaseNode(true,true);return}
 if(k==='Escape'&&page===6&&!$('#order-route').hidden){toggleRoute(false);return}
 if(k==='Escape'&&page===6&&!$('#plan-table').hidden){setTable(false);return}
 if(k==='Escape'&&viewState){closeSky();return}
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
function loadPage(){
 const [,group,key,step]=location.hash.split('/');
 const offset=M.max(0,parseInt(key,10)-1||0);
 show(getIndex(),!!group);
 if((group==='connect'||group==='start')&&mapPage()){
  if(page===0&&group==='start'){focusBase=true;toggleSky();seedSky()}
  if(page===6&&+step>=1&&+step<6){frame(+step,false);syncSky()}
  pinNode(key);return
 }
 if(page===0&&group&&group!=='all')openBranch(group,key);
 if(page===0&&group==='all')searchSky();
 if(page>0&&page<4&&group==='point'&&toolsByKey[key])visitStar(key,toolsByKey[key].k,key);
 if(page>0&&page<4&&group==='links')directory(page-1);
 if(page>0&&page<4&&group==='compare')compareAll(key);
 if(page>0&&page<4&&group==='photos')gallery(page-1,offset);
 if(page===4&&group==='core')core();
 if(page===4&&group==='share')$('#share').click();
 if(page===5&&group==='cards')inspectProof(0);
 if(page===5&&group==='structure')$('#checklist').click();
 if(page===5&&group==='reference')gallery(5,offset);
 if(page===5&&group==='mishido')gallery(6,offset);
 if(page===5&&group==='design')gallery(7,offset);
 if(page===6&&(group==='track'||group==='route'))toggleRoute(true);
 if(page===6&&(group==='month'||group==='table')&&+key>=1&&+key<=6)frame(+key,group==='month');
 if(page===6&&group==='table')setTable(true);
 if(page===6&&group==='track')$('#track').click();
 if(page===6&&group==='area'&&horizon.some(row=>row[0]===Number(key)))explainArea(Number(key));
 if(page===8&&group==='bill')$('#bill').click();
}
addEventListener('hashchange',loadPage);loadPage();
startMotion();
document.fonts.ready.then(()=>{fit();if(pinned)refreshNode()});
// Preload the gallery in the background once the selected slide is ready.
addEventListener('load',()=>{
 requestAnimationFrame(()=>{
  for(const image of $$('section img[loading="lazy"]')){
   image.fetchPriority='low';
   image.loading='eager'
  }
 })
},{once:true});
