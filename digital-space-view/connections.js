'use strict';
// A shortlist of relationships for each channel. Only active points from a
// different direction are eligible. The first example in a direction wins.
const relatedHubs=[
 'articles landing wild mseo reviews blog yaMarket',
 'landing vk sales web ozon partner',
 'articles landing ozon loyalty infl promo',
 'doctors articles yandex landing orm',
 'yandex tg web ozon blog reviews',
 'zen yandex landing tg infl webstore',
 'mseo reviews sales tg loyalty landing',
 'tg video sales landing ozon',
 'loyalty webstore tg web',
 'landing ozon partner articles mseo',
 'mseo wild tg landing webstore',
 'tg webstore sales ozon landing partner'
];
const ties={
 yandex:'context articles landing reviews',
 google:'blog articles landing serm',
 ai:'articles expert landing reviews',
 mseo:'wild reviews demand ozon apteka landing',
 context:'yandex landing web sales',
 target:'vk video web landing',
 display:'video landing web',
 retail:'ozon mseo sales wild',
 promo:'tg ozon partner sales',
 vk:'target video landing ozon webstore',
 tg:'infl landing ozon loyalty promo reviews sales',
 insta:'infl video webstore partner',
 tt:'video infl landing',
 yt:'video doctors landing webstore partner',
 zen:'articles yandex landing sales',
 ok:'articles landing loyalty ozon',
 max:'articles landing mail tg webstore',
 pressmedia:'expert yandex articles orm',
 expert:'doctors articles serm yandex',
 special:'video infl landing web',
 landing:'yandex ozon web tg mseo loyalty',
 webstore:'mail web tg loyalty reviews sales',
 articles:'zen yandex landing mseo web',
 video:'yt infl tg landing sales',
 blog:'google webstore tg web',
 podcasts:'expert tg doctors webstore',
 ozon:'mseo reviews sales tg promo landing',
 wild:'reviews mseo sales tg webstore',
 yaMarket:'mseo reviews web sales tg landing',
 mega:'mseo reviews sales landing tg',
 apteka:'landing mseo reviews tg webstore',
 commerce:'webstore web reviews mseo landing',
 infl:'tg promo sales landing wild',
 doctors:'expert articles tg sales webstore',
 partner:'tg sales webstore loyalty promo',
 nativeapp:'mail web loyalty webstore',
 miniapp:'tg webstore web',
 demand:'mseo articles wild yandex',
 web:'landing context tg ozon',
 sales:'ozon partner tg infl wild',
 orm:'tg reviews pressmedia wild landing',
 serm:'yandex blog yaMarket mseo articles',
 reviews:'wild mseo landing tg webstore',
 mail:'webstore sales tg blog',
 loyalty:'tg webstore sales landing ozon'
};
const localRoutes=[
 {mseo:'yaMarket reviews',ozon:'mseo reviews',wild:'reviews mseo',yaMarket:'mseo reviews',reviews:'wild mseo'},
 {tg:'loyalty landing',loyalty:'tg landing',landing:'apteka tg loyalty',mseo:'apteka reviews'},
 {tg:'promo ozon partner',partner:'sales tg webstore',sales:'partner tg ozon',promo:'tg ozon sales',loyalty:'webstore mail tg',video:'yt tg partner',reviews:'webstore commerce',webstore:'blog loyalty tg'}
];
for(const t of toolList)if(!ties[t.key])throw Error('Нет связей '+t.key);
let pinned='',beamKey='',beamSource=null;
const panel=$('#connection');
function relatives(item){
 const profile=page>=1&&page<=3?localRoutes[page-1]:null;
 const ids=[profile?.[item.key]||'',ties[item.key]||'',relatedHubs[item.hub]].join(' ').trim().split(/\s+/);
 const all=new Map(atlasData.map(p=>[p.key,p])),out=[],seen=new Set([item.hub]);
 const max=innerWidth<900?2:3;
 for(const key of ids){
  const pt=all.get(key);if(!pt||!pt.lit||seen.has(pt.hub))continue;
  if(out.length>=max)break;
  out.push(pt);seen.add(pt.hub)
 }
 return out
}
function nodeHash(){
 const base='#'+(page+1);
 if(immersive)return base+'/sky'+(focusBase?'/plan':page===6&&futureMonth!==6?'/'+futureMonth:'');
 if(pinned)return base+(focusBase?'/start/':'/connect/')+pinned+(page===6&&futureMonth!==6?'/'+futureMonth:'');
 if(page===6)return futureHash();
 if(liveArea==='more')return base+'/more'+(focusBase?'/plan':'');
 return page===0&&focusBase?'#1/plan':base
}
function bindBeam(pt){
 const b=pt.btn;
 b.onpointermove=e=>{
  if(e.pointerType==='touch'||drawing||e.buttons||beamKey===pt.key||pinned||dialog.open||viewState||!pt.lit)return;
  if(pt.box)pt.frozen=[mapW,mapH,pt.x,pt.y,pt.box];
  previewBeam(pt)
 };
 b.onpointerleave=()=>{if(!pinned&&!drawing&&beamKey===pt.key)clearBeam()};
 b.onfocus=()=>{if(!pinned&&b.matches(':focus-visible')&&pt.lit&&!viewState&&!dialog.open)previewBeam(pt)};
 b.onblur=()=>{if(!pinned&&beamKey===pt.key)clearBeam()}
}
function clearBeam(){
 if(!beamKey)return;
 beamKey='';beamSource=null;
 hubMap.classList.remove('tracing');
 $('.bridges')?.replaceChildren();
 for(const pt of atlasData){
  pt.frozen=null;
  pt.btn.classList.remove('chosen-star','related-star','local-star');
  pt.path?.classList.remove('traced-ray')
 }
 placeLabels()
}
function releaseNode(updateHash=true,restore=false){
 if(!pinned&&!beamKey)return;
 const b=skyIndex.get(pinned)?.btn;
 if(pinned){
  b?.setAttribute('aria-pressed','false');
  if(restore)b?.focus({preventScroll:true});
  pinned='';panel.hidden=true;panel.replaceChildren();document.body.classList.remove('examining');
  scenes.forEach(s=>s.inert=immersive);
  if(updateHash)history.replaceState(null,'',nodeHash())
 }
 clearBeam()
}
const nameFor=x=>x.tap?toolsByKey[x.key].name:groupNames[x.hub];
// The selected tool and its reference stay on the same spread as the map.
const proofMap=[
 {'hub-0':0,'hub-6':0,'hub-10':2,mseo:0,yaMarket:0,wild:1,reviews:2},
 {'hub-2':1,'hub-4':2,'hub-6':0,'hub-11':1,tg:1,loyalty:1,landing:2,ozon:0,wild:0,yaMarket:0,mega:0,apteka:0},
 {'hub-1':2,'hub-2':1,'hub-4':5,'hub-6':2,'hub-7':0,'hub-9':3,'hub-11':4,tg:2,promo:2,partner:0,sales:3,loyalty:4,webstore:5,commerce:5,wild:6,ozon:1}
];
const proofLines=[
 ['В заголовке написано «30 капсул». На упаковке и в характеристиках указаны таблетки.','Покупатель видит на обложке 30 таблеток и витамины B9 и B12.','В отзыве на Wildberries покупатель обращает внимание на название товара.'],
 ['На сайте можно выбрать маркетплейс или интернет-аптеку и перейти к продавцу.','С сайта по QR-коду переходят в Telegram за купоном на следующую покупку.','С первого экрана покупатель переходит к списку продавцов.'],
 ['У партнёра есть свой промокод. Покупатель получает скидку, автор — процент от заказа.','Из публикации о новинке можно перейти к покупке на Ozon.','Один пост ведёт на две площадки. Читатель выбирает Ozon или Wildberries.','Промокод связывает оплаченный заказ с публикацией автора.','В Telegram покупателю предлагают скидку на следующий заказ.','В интернет-магазине можно выбрать продукт и оформить заказ.','На обложке крупно видны название, дозировка и количество капсул.']
];
const activityNotes={
 oz:'«Адеметикс» представлен на Ozon, Wildberries и Яндекс Маркете.',
 ut:'На «Ютеке» покупатель может найти «Гепарамакс Форте», сравнить предложения аптек и прочитать отзывы.',
 vk:'ВКонтакте у Dr. Zubareva есть сообщество бренда.',
 video:'У бренда свой видеоканал на YouTube. Материалы можно смотреть отдельно от ленты в соцсетях.',
 dinsta:'Профиль Натальи Зубаревой в Instagram дополняет каналы бренда.',
 dmax:'Наталья Зубарева ведёт авторский канал в MAX.',
 blog:'На сайте Dr. Zubareva блог и каталог продуктов доступны в одном месте.',
 podcast:'Подкаст позволяет подробно обсудить тему, которую затронули в короткой публикации.',
 dya:'Продукцию Dr. Zubareva можно найти на Яндекс Маркете.',
 dmega:'У Dr. Zubareva есть товары и на Мегамаркете.',
 dut:'Продукцию можно найти на «Ютеке» и «Аптеке.ру».',
 ratings:'Отзывы о магазине можно прочитать в Яндексе ещё до заказа на сайте.',
 dmail:'На сайте магазина можно подписаться на рассылку.'
};
function brandEvidence(item){
 const g=page-1,n=proofMap[g][item.key],data=comparisons[g][2][n];
 const text=proofLines[g][n]||activityNotes[item.target]||comparisons[g][1];
 const target=item.target;
 const link=target&&refs[target]?href(refs[target],(directories[g].flatMap(a=>a.slice(1)).find(t=>t.split(':')[0]===target)||':Открыть на площадке').split(':')[1]):'';
 const image=data?mediaPhoto(data[0],data[1],'data-roll="'+g+'" data-frame="'+n+'"','point-photo'):'';
 return {text,image,link}
}
function selectedPanel(item,links){
 const profile=page>0&&page<4;
 const context=profile?comparisons[page-1][0]:page===6?'Адеметикс · '+monthNames[futureMonth-1]+' 2027':focusBase?'План работ':(item.tap?sectors[item.hub].title:'Диджитал-маркетинг');
 const name=item.tap?toolsByKey[item.key].name:sectors[item.hub].title;
 const topic=profileTopic(item.hub);
 const action=!page||!skyPage()?(item.tap?'Об инструменте':'Все инструменты'):page===6?'План работ':(!item.tap&&topic||item.key==='apteka'||item.key==='tg'&&page===3?'Сравнить бренды':'Открыть пример');
 const evidence=profile?brandEvidence(item):null;
 const text=profile?evidence.text:page===6?deliverables[item.hub][2]:item.tap?toolsByKey[item.key].detail:sectors[item.hub].goal;
 const jump=links.map(x=>'<button data-related="'+x.key+'">'+x.name+icon('arr')+'</button>').join('');
 const tool='<button id="connection-action" class="cta">'+action+icon('arr')+'</button>';
 panel.innerHTML='<div class="connection-title"><small>'+esc(context)+'</small><h2>'+esc(name)+'</h2></div><p>'+esc(text)+'</p>'+(evidence?.image||'')+'<div class="connection-neighbors">'+(evidence?.link||'')+jump+'</div><div class="connection-ops">'+tool+'<button id="reset-map">'+icon('x')+' К карте</button></div>';
 panel.classList.toggle('long-title',name.length>20);
 panel.classList.toggle('has-shot',!!evidence?.image);
 panel.hidden=false;scenes[page].inert=true;
 $('#reset-map').onclick=()=>releaseNode(true,true);
 $('#connection-action').onclick=()=>{const {key,hub,tap}=item;releaseNode();visitStar(key,hub,tap)};
 for(const b of panel.querySelectorAll('[data-related]'))b.onclick=()=>pinNode(b.dataset.related,true);
 document.body.classList.add('examining')
}
function pinNode(key,moveFocus=false){
 if(key===pinned){releaseNode(true,true);return}
 const item=skyIndex.get(key);
 if(!item||!item.lit||viewState||!mapPage())return;
 stopReplay();if(beamKey!==key)releaseNode(false);
 pinned=key;item.btn.setAttribute('aria-pressed','true');
 const links=relatives(item);
 selectedPanel(item,links);previewBeam(item,links);
 history.replaceState(null,'',nodeHash());
 if(moveFocus)$('#connection-action').focus({preventScroll:true})
}
function previewBeam(pt,targets=relatives(pt)){
 if(beamKey===pt.key)return;
 clearBeam();
 beamKey=pt.key;beamSource=pt;
 hubMap.classList.add('tracing');
 const prominent=new Set([pt.key,...targets.map(t=>t.key)]);
 const hubs=new Set([pt.hub,...targets.map(t=>t.hub)]);
 for(const item of atlasData){
  if(item===pt)item.btn.classList.add('chosen-star');
  else if(prominent.has(item.key)||!item.tap&&hubs.has(item.hub))item.btn.classList.add('related-star');
  else if(item.hub===pt.hub&&item.lit)item.btn.classList.add('local-star');
  if(item.path&&(prominent.has(item.key)||item.hub===pt.hub&&item.lit))item.path.classList.add('traced-ray')
 }
 $('.bridges').innerHTML=targets.map((x,j)=>'<path class="bridge" pathLength="1" data-dest="'+x.key+'" style="--j:'+j+'"/>').join('');
 placeLabels();redrawBridges()
}
function redrawBridges(){
 if(!beamSource)return;
 const x=beamSource.x,y=beamSource.y;
 for(const p of $$('.bridge')){
  const dest=skyIndex.get(p.dataset.dest);
  const a=dest.x,b=dest.y,d=Math.hypot(a-x,b-y),k=Math.min(.17,64/d);
  p.setAttribute('d','M'+x+' '+y+' Q'+((a+x)/2+(b-y)*k)+' '+((b+y)/2-(a-x)*k)+' '+a+' '+b)
 }
}
document.addEventListener('click',e=>{
 if(pinned&&!dialog.open&&performance.now()>=suppressClick&&!e.target.closest('button,a,#connection,dialog'))releaseNode()
});
