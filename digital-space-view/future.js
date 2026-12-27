'use strict';
// A new point represents a launched channel or workstream, never predicted revenue.
const horizon=[
 [0,1,'Выдача Маркета',[
  [1,'Группы запросов для трёх площадок','Группы запросов'],
  [2,'SEO карточек и контроль позиций','SEO карточек и позиции']]],
 [6,1,'Ozon, WB, Маркет',[
  [1,'Аудит карточек на трёх площадках','Аудит карточек'],
  [2,'Новые галереи и тест трёх обложек','Тест трёх обложек'],
  [4,'Отбор новых интернет-магазинов','Отбор магазинов'],
  [5,'Оценка комиссий и прибыли с заказа','Оценка маржи'],
  [6,'Новые карточки и две заявки в магазины','Карточки и две заявки']]],
 [10,0,'Отзывы и вопросы',[
  [1,'Мониторинг бренда и конкурентов','Мониторинг и ответы'],
  [2,'Мониторинг, ответы и ежемесячный отчёт','Ответы и отчёты']]],
 [4,2,'',[[2,'Состав, документы и ссылки на продавцов','Состав и где купить']]],
 [2,3,'',[[2,'ВКонтакте, Telegram, ОК и Дзен','ВКонтакте, ОК, Telegram и Дзен']]],
 [5,3,'',[[2,'8 статей в Дзене','8 статей в Дзене'],[3,'16 статей в Дзене и первые видео','16 статей и видео'],[4,'24 статьи в Дзене и видео','24 статьи и видео'],[5,'32 статьи в Дзене и видео','32 статьи и видео'],[6,'40 статей в Дзене и видео','40 статей и видео']]],
 [9,2,'',[[2,'Переходы с сайта к продавцам','Переходы с сайта'],[3,'Переходы и заказы по промокодам','Переходы и заказы'],[6,'Переходы и оплаченные заказы по источникам','Переходы и заказы']]],
 [7,4,'',[[3,'Первая волна публикаций','Первая волна'],[4,'Две волны публикаций','Две волны'],[5,'Три волны публикаций у врачей и блогеров','Три волны публикаций']]]
];
const monthNames=['Январь','Февраль','Март','Апрель','Май','Июнь'];
let futureMonth=6, playback=0;
function futureHash(){
 if(!$('#order-route').hidden)return '#7/route';
 if(!$('#plan-table').hidden)return '#7/table'+(futureMonth===6?'':'/'+futureMonth);
 return futureMonth===6?'#7':'#7/month/'+futureMonth
}
function resetFuture(){
 stopReplay();
 if(page!==6)return;
 $('#order-route').hidden=true;$('#future').hidden=false;$('#plan-table').hidden=true;$('#future-sky').hidden=false;
 $('#stages').innerHTML=months.map((label,j)=>'<button data-stage="'+(j+1)+'" aria-label="'+monthNames[j]+' 2027">'+label+'</button>').join('');
 frame(6,false)
}
function setTable(open){
 stopReplay();$('#plan-table').hidden=!open;$('#future-sky').hidden=open;
 surface();history.replaceState(null,'',futureHash())
}
function toggleRoute(open){
 stopReplay();$('#order-route').hidden=!open;$('#future').hidden=open;surface();
 history.replaceState(null,'',futureHash());
 if(!reduced.matches)$(open?'#order-route':'#future').animate([{opacity:0,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:320,easing:'ease-out'})
}
const recap=[
 'Проверяем карточки на трёх площадках и начинаем отслеживать упоминания бренда.',
 'Запускаем сайт и четыре канала. В Дзене выходят первые восемь статей.',
 'Первые публикации врачей и блогеров. Сравниваем переходы и заказы по промокодам.',
 'Вторая волна публикаций у авторов. Отбираем интернет-магазины для новых размещений.',
 'Завершаем третью волну публикаций. Сравниваем расходы и заказы по авторам.',
 'Четыре соцсети, 40 статей в Дзене и три волны публикаций у врачей и блогеров.'
];
function frame(n,sync=true){
 if(sync)releaseNode(false);
 futureMonth=n;
 let count=0;
 const rows=horizon.map(([id,,now,phases])=>{
  let state=phases.filter(s=>s[0]<=n).at(-1);
  if(state)count++;

  const today=now?mark+'<span>'+now+'</span>':'<i>–</i>';
  const content=state?mark+'<span class="long">'+state[1]+'</span><span class="brief">'+state[2]+'</span>':'<i>–</i>';
  const actual=id===4?'Сайт бренда':shortNames[id];
  return '<button class="impact-row" data-area="'+id+'"><b>'+actual+'</b><span class="present-day">'+today+'</span><span class="planned-day'+(state?' active':'')+'">'+content+'</span>'+icon('plus')+'</button>'
 });
 const box=$('#changes');
 if(!box.children.length)box.innerHTML=rows.join('');
 else rows.forEach((s,i)=>{
  let item=box.children[i],template=document.createElement('template');template.innerHTML=s;
  let next=template.content.firstElementChild,delta=next.querySelector('.planned-day');
  if(item.querySelector('.planned-day').textContent!==delta.textContent){
   item.querySelector('.planned-day').replaceWith(delta);
   if(!reduced.matches)delta.animate([{opacity:.18,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:340,easing:'ease-out'})
  }

 });
 const stat=(caption,num)=>'<span>'+caption+' <b>'+num+' <small>из '+branches.length+'</small></b></span>';
 $('.future-summary').innerHTML='<span>Направления</span>'+stat('Сейчас',branchCount(1))+stat('<span>'+monthNames[n-1]+' <i>2027</i></span> <em>план</em>',count);
 $$('[data-stage]').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===n-1)));
 $('#progress-count').innerHTML='<b class="starting">'+branchCount(1)+'</b>'+icon('arr')+'<b>'+count+'</b> из '+branches.length+' направлений';
 $('#future-note').innerHTML='<b>'+monthNames[n-1]+' 2027</b> · '+recap[n-1];
 $('#plan-month').textContent=n===6?'Через полгода':monthNames[n-1]+' 2027 · план';
 if(sync){
  if(mapPage())syncSky();
  history.replaceState(null,'',futureHash())
 }
}
function stopReplay(){
 clearInterval(playback);playback=0;
 const b=$('#replay');b.setAttribute('aria-pressed','false');
 b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4L20 12 6 20Z"/></svg>По месяцам'
}
$('#open-table').onclick=()=>setTable(true);
$('#show-stars').onclick=()=>setTable(false);
$('#open-route').onclick=()=>toggleRoute(true);
$('#back-plan').onclick=()=>toggleRoute(false);
$('#stages').onclick=e=>{let b=e.target.closest('button');if(b){stopReplay();frame(+b.dataset.stage)}};
$('#replay').onclick=()=>{
 if(playback){stopReplay();return}
 frame(futureMonth===6?1:futureMonth);
 $('#replay').setAttribute('aria-pressed','true');
 $('#replay').innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4H10V20H5Z M14 4H19V20H14Z"/></svg>Пауза';
 playback=setInterval(()=>{
  frame(futureMonth+1);
  if(futureMonth===6)stopReplay()
 },2200)
};
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopReplay()});
$('#modal').addEventListener('beforetoggle',e=>{if(e.newState==='open')stopReplay()});
if(horizon.length!==branchCount(0)||horizon.some(([id,,now])=>!branchHit(id,0)||!!now!==branchHit(id,1)))throw Error('Проверьте направления по плану');


const deliverables={
 0:['Поиск и SEO','Январь и февраль','Соберём запросы для каждой площадки. Выделим группы по составу, дозировке и намерению купить. Обновим заголовки, характеристики и описания.','Проверим, как изменились позиции в поиске, переходы и заказы.',[1]],
 6:['Онлайн-продажи','Январь — февраль и апрель — июнь','На Ozon, Wildberries и Яндекс Маркете сверим текст и фото с упаковкой. Сравним три обложки. В апреле начнём отбор новых магазинов, к концу июня подадим две заявки.','Сопоставим добавления в корзину, оплаченные заказы и прибыль на заказ.',[1,5]],
 10:['Управление репутацией','Январь — июнь','Будем собирать позитивные, нейтральные и негативные упоминания бренда и конкурентов в открытом интернете. Подготовим ответы на вопросы и отзывы.','Каждый месяц покажем динамику индексов, источники и причины проблем. Предложим, что изменить.',[0]],
 4:['Сайт бренда','Запуск в феврале','В январе подготовим структуру и дизайн. На одной странице соберём фотографии, состав, документы и ответы на вопросы.','Измерим, как часто покупатели переходят с сайта к каждому продавцу.',[2]],
 2:['Социальные сети','Февраль — июнь','Оформим сообщества ВКонтакте, в Одноклассниках и Telegram. Для этих трёх площадок подготовим по три поста в неделю. В Дзене опубликуем восемь статей в месяц.','Сравним охваты, подписки и переходы по каналам.',[3]],
 5:['Статьи и видео','Февраль — июнь','В Дзене выпустим по восемь статей в месяц. С марта добавим видео. В материалах ответим на вопросы о составе, форме выпуска и покупке.','По меткам на ссылках увидим, какие публикации приводят читателей на сайт.',[3]],
 9:['Аналитика продаж','С февраля','Сопоставим переходы из публикаций на сайт и в карточки. Сравним заказы по промокодам через 7 и 14 дней после размещения у автора.','Рассчитаем стоимость оплаченного заказа, чтобы выбрать форматы для следующей волны.',[2,4]],
 7:['Работа с авторами','Март — май','Подберём врачей и блогеров. Согласуем материалы и проведём три волны публикаций со ссылками и промокодами.','Для каждого автора сравним расходы, переходы и оплаченные заказы.',[4]]
};
if(horizon.some(([id,offer])=>!deliverables[id][4].includes(offer))||new Set(horizon.map(t=>t[0])).size!==horizon.length)throw Error('Сверьте направления со сметой');
function explainArea(id){
 stopReplay();
 const [title,when,work,test,ids]=deliverables[id];
 pop('<small data-details="'+id+'">'+when+'</small><h3>'+title+'</h3><p>'+work+'</p><p>'+test+'</p><div class="detail-links">'+ids.map(i=>'<button data-offer="'+i+'">'+ganttNames[i]+icon('plus')+'</button>').join('')+'<button data-go="8">К предложению '+icon('arr')+'</button></div>')
}
