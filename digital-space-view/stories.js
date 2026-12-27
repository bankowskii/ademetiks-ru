'use strict';
// A chapter has a first view and one continuous, independently scrollable story.
const depthNames=['Все инструменты','Карточки и отзывы','Сайт и программа лояльности','Как устроены продажи','100 запросов','Примеры карточек','План по месяцам','Задачи и показатели','Подробная смета','Список для запуска'];
const monthsLower=['январь','февраль','март','апрель','май','июнь'];
const editorial=[
 ['Сейчас','Покупатели сравнивают цены и уточняют состав прямо на маркетплейсах.'],
 ['Прямой конкурент','На сайте выбирают продавца. За купоном на следующую покупку переходят в Telegram.'],
 ['БАДы Dr. Zubareva','Один пост ведёт на Ozon и Wildberries. За заказы по промокоду автор получает процент.']
];
const curated=[
 ['Карточка на Яндекс Маркете','Обложка на Wildberries','Отзыв о названии товара','Вопрос о цене','Состав на упаковке'],
 ['Выбор продавца','Купоны в Telegram','Сайт продукта'],
 ['Партнёрская программа','Запуск продукта в Telegram','Две ссылки в одном посте','Заказы по промокоду','Повторная покупка','Интернет-магазин','Карточка на Wildberries']
];
const thumbState=[0,0,0];
const originalSize={"cardthree":[810,1080],"cardtwo":[810,1080],"dzena":[1152,648],"firsta":[810,1080],"firstb":[810,1080],"firstc":[810,1080],"ge-buy":[1550,972],"ge-loyal":[1320,819],"ge-main":[1440,685],"label":[654,184],"layout":[1628,987],"mishwb1":[900,1200],"mishwb2":[900,1200],"ruprice":[697,118],"wb-form":[221,26],"wb-fragment":[380,26],"wb1":[900,1200],"wb2":[900,1200],"yamform":[739,464],"zub-brand":[1310,796],"zub-choice":[800,279],"zub-ozon":[700,1213],"zub-partner":[1270,930],"zub-repeat":[630,1625],"zub-shop":[1130,747],"zubwb1":[900,1200],"zubwb2":[900,1200],"zubwb3":[900,1200],"zubwb7":[900,1200],"zubwb8":[900,1200]};
function mediaPhoto(file,title,attr='',cls=''){
 const [width,height]=originalSize[file];
 return '<button class="media-photo '+cls+'" '+attr+' aria-label="'+esc(title)+'. Увеличить"><img width="'+width+'" height="'+height+'" loading="lazy" src="assets/'+file+'.webp" alt="'+esc(title)+'"><i>'+icon('open')+'</i></button>'
}
function carousel(index,n=0){
 const photos=comparisons[index][2],i=(n+photos.length)%photos.length;
 thumbState[index]=i;
 const [file,title,url]=photos[i],el=$('#media-'+index);
 el.innerHTML=mediaPhoto(file,title,'data-roll="'+index+'" data-frame="'+i+'"','hero-photo')+
 '<div class="picture-index"><div class="picture-controls"><button data-turn="-1" aria-label="Предыдущий пример">'+icon('arr')+'</button><span>'+slug(i+1)+' / '+slug(photos.length)+'</span><button data-turn="1" aria-label="Следующий пример">'+icon('arr')+'</button></div>'+
 (url?href(refs[url],curated[index][i]):'<span>'+curated[index][i]+'</span>')+'</div>';
 if(!reduced.matches&&page===index+1)el.querySelector('img').animate([{opacity:0,transform:'translateX(10px)'},{opacity:1,transform:'none'}],{duration:320,easing:'ease-out'})
}
function profiles(){
 comparisons.forEach(([title],i)=>{
  const [cap,copy]=editorial[i];
  const period=i?'<small>'+cap+'</small>':'<div class="sky-period"><span>Сейчас</span><i></i><button data-go="6">Через полгода '+icon('arr')+'</button></div>';
  scenes[i+1].innerHTML=period+'<h2>'+esc(title)+'</h2><p class="hero-copy">'+copy+'</p><div class="hero-media" id="media-'+i+'"></div><div class="actions"><button class="link" data-compare>Сравнить бренды '+icon('plus')+'</button><button class="link" data-dir="'+i+'">Все ссылки '+icon('plus')+'</button></div>';
  carousel(i)
 })
}
function monthPicture(n){
 const data=[
  ['yamform','Сверка карточек','data-proof="0"'],['layout','Макет сайта','data-img="layout" data-title="Макет сайта"'],
  ['dzena','Макет публикации для Дзена','data-img="dzena" data-title="Макет публикации для Дзена"'],
  ['firsta','Тест трёх обложек','data-roll="3" data-frame="1"'],['cardtwo','Состав на карточке','data-roll="3" data-frame="3"'],
  ['firstb','Макет карточки','data-roll="3" data-frame="0"']
 ][n-1];
 let files=n===6?['firstb','cardtwo','cardthree']:n===5?['cardtwo','cardthree']:n===4?['firsta','firstb','firstc']:[];
 return files.length?'<div class="product-run">'+files.map((f,i)=>mediaPhoto(f,'Макет карточки','data-roll="3" data-frame="'+({firstb:0,firsta:1,firstc:2,cardtwo:3,cardthree:4})[f]+'"')).join('')+'</div>':mediaPhoto(...data)
}
function jump(label,attr,type='arr'){
 return '<button class="link" '+attr+'>'+label+icon(type)+'</button>'
}
function pairText(tag,headline,description,links=''){
 return '<div class="narrative">'+(tag?'<small>'+tag+'</small>':'')+'<h3>'+headline+'</h3>'+(description?'<p>'+description+'</p>':'')+(links?'<div class="text-links">'+links+'</div>':'')+'</div>'
}
function paired(body,visual,style=''){
 return '<article class="spread '+style+'">'+body+'<div class="display">'+visual+'</div></article>'
}
function imageFrom(g,k,caption='',cl=''){
 const [file,title,url]=g<3?comparisons[g][2][k]:proofSets[g-4][k];
 return '<figure class="evidence '+cl+'">'+mediaPhoto(file,title,'data-roll="'+g+'" data-frame="'+k+'"')+
 (caption?'<figcaption>'+(url?href(refs[url],caption):esc(caption))+'</figcaption>':'')+'</figure>'
}
function catalogue(i){
 return '<div class="resources"><div class="subheading"><h3>Где представлен бренд</h3>'+jump('Сравнить бренды','data-compare','plus')+'</div><div class="resource-cols">'+directories[i].map(([group,...list])=>'<div><h4>'+esc(group)+'</h4>'+list.map(brandLink).join('')+'</div>').join('')+'</div></div>'
}
function pills(...keys){return keys.map(brandLink).join('')}
function channelIndex(offerOnly=false){
 return layoutOrder.map(k=>{
  const sector=sectors[k],items=sector.items.filter(t=>!offerOnly||t.offer);
  if(!items.length)return '';
  return '<article><h4>'+sector.title+'</h4><div>'+items.map(x=>'<button data-entry="'+x.key+'">'+x.name+icon('arr')+'</button>').join('')+'</div></article>'
 }).join('')
}
function indexStory(){
 return '<div class="library"><div class="subheading"><h3>Инструменты продвижения</h3><div class="tabs"><button data-filter="all" aria-pressed="true">Все 45</button><button data-filter="offer" aria-pressed="false">План на полгода</button></div></div>'+
 '<div id="all-tools">'+channelIndex()+'</div></div>'
}
function brandStory(i){
 if(!i)return paired(pairText('Яндекс Маркет','Один товар, два описания','В названии указаны 30 капсул. На фотографии и в характеристиках — таблетки. Сначала сверим данные во всех карточках.',pills('ya:Яндекс Маркет')+jump('Сравнить обложки','data-go="5"')),imageFrom(0,0))+
 paired(pairText('Wildberries','Что именно покупает человек?','На обложке указаны витамины B9 и B12. Дозировку адеметионина можно найти в галерее.',pills('wb:Карточка товара','wbq:Вопросы о составе')),imageFrom(0,1)+imageFrom(0,4),'reverse tone duo-img')+
 '<div class="quotes"><h3>О чём спрашивают покупатели</h3><div class="double">'+imageFrom(0,3,'Вопрос о разнице в цене')+imageFrom(0,2,'Отзыв о названии товара')+'</div></div>'+catalogue(0);
 if(i===1)return paired(pairText('Сайт продукта','От упаковки к продавцу','На первом экране видны упаковка и кнопка «Где купить». Покупателю не нужно заново искать название товара.',pills('gep:Открыть сайт','gpdf:Инструкция')),imageFrom(1,2))+
 paired(pairText('Онлайн-продажи','Где оформить заказ','На одной странице собраны маркетплейсы и интернет-аптеки. Покупатель выбирает привычную площадку.',pills('geb:Выбор продавца','ut:Ютека','gap:Аптека.ру')),imageFrom(1,0),'reverse tone')+
 paired(pairText('Повторная покупка','Купон в Telegram','На сайте размещён QR-код программы лояльности. По нему можно перейти в канал и получить купон на скидку.',pills('gloy:Условия программы','gtg:Telegram')),imageFrom(1,1))+catalogue(1);
 return '<article class="spread post-layout"><div>'+pairText('Telegram','Из поста сразу в магазин','Под описанием продукта стоят две ссылки. Читатель выбирает между Ozon и Wildberries.',pills('feed:Публикация о новинке','choice:Пост со ссылками'))+imageFrom(2,2)+'</div><div class="display">'+imageFrom(2,1)+'</div></article>'+
 paired(pairText('Работа с авторами','Заказ можно связать с автором','Участник партнёрской программы получает промокод. Его покупатели получают скидку, а сам автор — процент от оплаченных заказов.',pills('partner:Условия для авторов')),imageFrom(2,0)+imageFrom(2,3),'reverse tone stacked')+
 '<article class="spread post-layout"><div>'+pairText('Собственный магазин','Повод вернуться','Публикация в канале и предложение на сайте ведут к следующей покупке.',pills('discount:Пост о повторном заказе','dr:Интернет-магазин'))+imageFrom(2,5)+'</div><div class="display">'+imageFrom(2,4)+'</div></article>'+
 paired(pairText('Карточка товара','Упаковка крупным планом','На обложке рядом с банкой стоят название, дозировка и количество капсул. В галерее можно изучить состав и этикетку.',pills('dwb:Wildberries')+jump('Другие карточки','data-go="5"')),imageFrom(2,6)+imageFrom(5,2),'reverse blue-paper duo-img')+catalogue(2)
}
function volumes(){
 $('#dose-share').textContent=percent(brandDemand,frequency(examplesQ[2]));
 $('#clouds').innerHTML=examplesQ.map((q,i)=>{
  const n=frequency(q);
  return '<a class="word" href="'+esc(wordURL(q))+'" target="_blank" rel="noopener noreferrer" aria-label="Вордстат, '+esc(q)+'"><div><span>'+q+' ↗</span><strong>'+money(n)+'</strong></div><i style="--volume:'+100*n/frequency(examplesQ[0])+'%;--order:'+i+'"></i></a>'
 }).join('')
}
function wordsStory(){
 return '<div class="word-index"><div class="subheading"><h3>100 поисковых запросов</h3>'+jump('Сравнить частоты','id="rates"','plus')+'</div><div class="tabs">'+coreLabels.map((t,j)=>'<button data-terms="'+j+'">'+t+'</button>').join('')+'</div><div id="terms"></div></div>'+
 paired(pairText('Семантическое ядро','От запроса к заголовку','Группируем запросы по составу, дозировке и намерению купить. Для каждой площадки подготовим свой заголовок, характеристики и описание.',jump('Карточка товара','data-go="5"')), '<div class="keyword-title">Адеметионин <em>400 мг</em><br>с витаминами B9 и B12,<br>Адеметикс, 30 таблеток</div>','tone')
}
function terms(i){
 $$('[data-terms]').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
 $('#terms').innerHTML=queries[i].map(([label,list])=>'<div><h4>'+esc(label)+'</h4>'+list.map(([t,n])=>'<a class="term" target="_blank" rel="noopener noreferrer" href="'+esc(wordURL(t))+'"><span>'+esc(t)+' ↗</span><b>'+money(n)+'</b></a>').join('')+'</div>').join('')
}
function auditStory(){
 const trio=(items,cls='')=>'<div class="trio '+cls+'">'+items.map(([g,k,c])=>imageFrom(g,k,c)).join('')+'</div>';
 return '<div class="gallery-block"><div class="subheading"><h3>Что нужно исправить</h3>'+jump('Сравнить данные','data-proof="0"','plus')+'</div><div class="two-sites"><div><h4>Wildberries</h4><div class="wb-data">'+imageFrom(4,1)+'<div>'+imageFrom(4,2,'Описание')+imageFrom(4,3,'Форма выпуска')+'</div></div></div><div><h4>Яндекс Маркет</h4>'+imageFrom(4,0,'Заголовок и характеристики')+'</div></div></div>'+
 '<div class="gallery-block tone"><div class="subheading"><h3>Что видно в выдаче</h3>'+pills('dwb:Dr. Zubareva','mishido:MISHIDO')+'</div><div class="sample-pair"><div>'+imageFrom(5,0)+'<h4>Dr. Zubareva</h4><p>Банку легко узнать в выдаче. Название и количество капсул видны рядом. У карточки больше 116 тысяч оценок.</p></div><div>'+imageFrom(6,0)+'<h4>MISHIDO</h4><p>Масса цитрата и количество калия указаны отдельно. Покупатель может сравнить значения на одну порцию.</p></div><div>'+imageFrom(6,1)+'<h4>Сравнение по строкам</h4><p>Одинаковые параметры стоят друг напротив друга. Для сравнения достаточно просмотреть одну строку.</p></div></div></div>'+
 '<div class="gallery-block"><div class="subheading"><h3>Что важно после клика</h3>'+pills('dwb:Галерея Dr. Zubareva')+'</div><div class="four">'+[[1,'Компоненты'],[2,'Состав на порцию'],[3,'Документы'],[4,'Этикетка']].map(([k,t])=>imageFrom(5,k,t)).join('')+'</div></div>'+
 '<div class="gallery-block blue-paper"><div class="subheading"><h3>Три обложки «Адеметикса»</h3>'+jump('Структура карточки','data-structure','plus')+'</div>'+
 trio([[7,3,'Акцент на названии'],[7,0,'Акцент на дозировке'],[7,4,'Акцент на упаковке']])+'</div>'+
 paired(pairText('Новая галерея','Что внутри упаковки','Во втором кадре укажем состав на одну таблетку, в третьем — форму выпуска и количество. Проверим, как меняются переходы из выдачи и оплаченные заказы.',jump('Перейти к плану','data-go="6"')),imageFrom(7,1)+imageFrom(7,2),'duo-img')
}
function futureStory(){
 return '<div id="plan-table"><div class="subheading"><h3>Что изменится за полгода</h3>'+jump('К карте','id="show-stars" data-depth=""','arr')+'</div><div class="future-summary"></div><div id="changes"></div><div class="table-nav"><div id="table-months">'+months.map((t,j)=>'<button data-term-month="'+(j+1)+'">'+t+'</button>').join('')+'</div>'+jump('К предложению','data-go="8"')+'</div></div>'+
 '<div id="order-route" class="tone"><div class="subheading"><h3>Как довести покупателя до заказа</h3>'+jump('Как считаем продажи','id="track"','plus')+'</div><div class="route">'+examples.map(([title,text,file,cap],i)=>'<article><small>0'+(i+1)+'</small><h4>'+title+'</h4>'+mediaPhoto(file,cap,i===2?'data-roll="3" data-frame="0"':'data-img="'+file+'" data-title="'+cap+'"')+'<p>'+text+'</p></article>').join('')+'</div><div class="text-links">'+jump('К плану работ','id="back-plan" data-depth="table"')+jump('Смотреть приоритеты','data-go="7"')+'</div></div>'
}
function prioritiesStory(){
 return '<div class="work-list"><h3>Как оценим результат</h3>'+tasks.map(([group,sub,items],j)=>'<div class="priority-set"><small>'+group+'</small>'+items.map(([task,when,work,test],i)=>'<article><button data-pick="'+j+','+i+'">'+task+icon('arr')+'</button><p>'+when+'</p><p>'+work+'</p><strong>'+test+'</strong></article>').join('')+'</div>').join('')+'</div>'
}
function priceStory(){
 return '<div class="costs"><div class="subheading"><h3>Смета на полгода</h3><span>Тысячи рублей</span></div><div class="sum-table"><table><thead><tr><th>Направление</th>'+months.concat('Итого').map(m=>'<th>'+m+'</th>').join('')+'</tr></thead><tbody>'+offers.map(([a,b,c])=>rows(a,c)).join('')+rows('Всего',monthly)+'</tbody></table></div></div>'+
 '<div class="scope tone"><h3>Что входит в стоимость</h3>'+offers.map(([title,n,row,work,test],i)=>'<article><div><small>'+n+'</small><h4>'+title+'</h4></div><p>'+work+'</p><p>'+test+'</p></article>').join('')+'</div>'
}
const launch=[
 ['Цели и бюджет','План по заказам и выручке, бюджет работ и лимит на размещения.'],
 ['Статистика продаж','Доступ к данным Ozon, Wildberries и Яндекс Маркета по продажам, ценам, остаткам и позициям в поиске.'],
 ['Упаковка и документы','Фотографии всех сторон упаковки, актуальный состав и регистрационные документы.'],
 ['Согласование ответов','Контакт службы качества для вопросов о продукте и карточках.'],
 ['Сайт и сообщества','К февралю нужны домен и права на управление сообществами.']
];
function launchStory(){
 return '<div class="launch-grid"><div><h3>К старту в январе</h3><div id="checks" role="status"></div><a class="contact" href="https://t.me/bankowsky" target="_blank" rel="noopener noreferrer">Написать Анатолию <span>↗</span></a></div><div class="check-list">'+launch.map(([name,detail])=>'<label><input type="checkbox"><i>'+icon('tick')+'</i><span><b>'+name+'</b>'+detail+'</span></label>').join('')+'</div></div>'
}
function countChecks(){
 const n=$$('.check-list input:checked').length;
 $('#checks').textContent=n+' из '+launch.length+' готово'
}
function mountStories(){
 const bodies=[indexStory(),brandStory(0),brandStory(1),brandStory(2),wordsStory(),auditStory(),futureStory(),prioritiesStory(),priceStory(),launchStory()];
 $('#stories').innerHTML=bodies.map((v,i)=>'<div class="story" id="story-'+i+'" hidden>'+v+'<div class="next-story">'+jump(i===9?'В начало':titles[i+1],'data-go="'+((i+1)%10)+'"')+'</div></div>').join('');
 terms(0);countChecks();
 $('.check-list').onchange=countChecks;
 $('#rates').onclick=proportions;
 $('#track').onclick=trackOrder;
 $('#wipe input').oninput=e=>wipe(e.target.value);
 wipe(44);
 $('#pairing').onclick=()=>{
  const show=$('.slide-photos').hidden;
  $('.slide-photos').hidden=!show;$('.both-photos').hidden=show;
  $('#pairing').setAttribute('aria-pressed',String(show));
  $('#pairing span').textContent=show?'Показать рядом':'Наложить обложки';
  if(show)wipe(44)
 }
}
function wipe(n){
 $('#wipe').style.setProperty('--pos',n+'%');
 $('#wipe input').value=n;
 $$('[data-wipe]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.wipe===+n))
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const d=b.dataset;
 if(d.roll!=null)gallery(+d.roll,+d.frame);
 if(d.turn!=null)carousel(page-1,thumbState[page-1]+Number(d.turn));
 if(d.wipe!=null)wipe(d.wipe);
 if(d.terms!=null)terms(+d.terms);
 if(d.structure!=null)$('#checklist').click();
 if(d.pick){selectTask(d.pick);goDepth('')}
 if(d.termMonth){stopReplay();frame(+d.termMonth)}
 if(d.entry){jumpIn(areaByKey(d.entry),d.entry)}
 if(d.filter!=null){applyFocus(d.filter==='offer');liveArea='more';history.replaceState(null,'',nodeHash())}
 if(d.depth!=null)goDepth(d.depth)
})
