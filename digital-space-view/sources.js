'use strict';
const wordURL=q=>'https://wordstat.yandex.ru/?region=225&view=table&words='+encodeURIComponent(q);
const refs={
 ya:'https://market.yandex.ru/card/vitaminy-dlya-pecheni-ademetiks-30-bad-dlya-pecheni/5223106713',
 wb:'https://www.wildberries.ru/catalog/363095666/detail.aspx',
 oz:'https://www.ozon.ru/product/gepatoprotektor-ademetiks-dlya-vosstanovleniya-pecheni-30-kapsul-bad-dlya-pecheni-geparamaks-forte-1841959560/',
 wbq:'https://www.wildberries.ru/catalog/363095666/questions?imt=351675859',
 wh:'https://www.wildberries.ru/catalog/363095666/feedbacks?imt=351675859',
 yq:'https://market.yandex.ru/card/vitaminy-dlya-pecheni-ademetiks-30-bad-dlya-pecheni/5223106713/question--pochemu-tsena-silno-vyshe-rynochnoi-na-iandekse-1465rub-za-upakovku-na-ozone-i-valdberise-v-raione-1000rub-za-analogichnuiu-upakovku/28986282',
 yf:'https://market.yandex.ru/card/vitaminy-dlya-pecheni-ademetiks-30-bad-dlya-pecheni/5223106713/reviews',
 wy:'https://market.yandex.ru/category/adenozinmetionin',
 rawwb:'https://basket-21.wbbasket.ru/vol3630/part363095/363095666/info/ru/card.json',
 gep:'https://geparamax.com/',geb:'https://geparamax.com/#shoping-link',
 gpdf:'https://geparamax.com/geparamax-forte-instruktsiya.pdf',
 gtg:'https://t.me/+X_HmXHCZfb8xYWEy',gloy:'https://geparamax.com/#:~:text='+encodeURIComponent('к программе лояльности'),
 gozon:'https://www.ozon.ru/product/geparamaks-forte-gepatoprotektor-ademetionin-400-mg-30-tabletok-dlya-pecheni-bad-1153891403/',
 gwb:'https://www.wildberries.ru/catalog/178968251/detail.aspx',
 gap:'https://apteka.ru/samara/product/geparamaks-forte-30-sht-tabletki-massoj-1000-mg-61c3045c1b353c1324d146e1/',
 ut:'https://uteka.ru/product/geparamaks-forte-383258/',doctor:'https://geparamax.com/doctor',
 gz:'https://zdravcity.ru/p_geparamaks-forte-tabletki-p-o-plen-1000mg-30sht-0184427.html',
 gb:'https://www.budzdorov.ru/product/5128278',
 gm:'https://megapteka.ru/samara/catalog/zabolevaniya-pecheni-i-56/ademetionin-geparamaks-forte-4546939',
 gp:'https://planetazdorovo.ru/catalog/lekarstva-i-bad/pishchevaritelnyy-trakt/gepatoprotektory/geparamaks-forte-tab-30-sht-44624603/',
 gshop:'https://maksavit.ru/catalog/824895/',
 dr:'https://doctorzubareva.store/',dc:'https://doctorzubareva.store/catalog/',dchoose:'https://doctorzubareva.store/catalog/#goals',
 dcontact:'https://doctorzubareva.store/contacts/',dabout:'https://doctorzubareva.store/company/',
 blog:'https://doctorzubareva.store/blog/',feed:'https://t.me/doctor_zubareva/6639',
 partner:'https://partner.doctorzubareva.store/promo',video:'https://www.youtube.com/channel/UC573bLncfybTaJefF5sQ8DA',
 choice:'https://t.me/doctor_zubareva/6646',discount:'https://t.me/doctor_zubareva/6640',
 vk:'https://vk.com/doctor_zubareva_lab',ratings:'https://reviews.yandex.ru/shop/doctorzubareva.store',
 dtg:'https://t.me/doctor_zubareva',dtglab:'https://t.me/doctor_zubareva_lab',
 dya:'https://market.yandex.ru/business--dr-zubareva/57425322',
 dym:'https://market.yandex.ru/card/magniy-tsitrat-dr-zubareva--zubareva-bad-300-mg/102046848952',
 dwb:'https://www.wildberries.ru/catalog/158906715/detail.aspx',
 doz:'https://www.ozon.ru/product/magniy-tsitrat-dr-zubareva-tsitrat-magniya-300-mg-s-vitaminom-c-lyuteinom-rutinom-i-zeaksantinom-984128378/',
 dmp:'https://doctorzubareva.store/catalog/vitaminy_dr_zubareva_/514/',
 dmail:'https://doctorzubareva.store/#:~:text='+encodeURIComponent('подписаться на рассылку'),
 podcast:'https://podcasts.apple.com/lu/podcast/podcast/id1690389361/episodes',
 mishido:'https://www.wildberries.ru/catalog/165750308/detail.aspx',
 adhoc:wordURL('Адеметикс'), component:wordURL('адеметионин 400 мг')
};
const directories=[
 [['Маркетплейсы','oz:Ozon','wb:Wildberries','ya:Яндекс Маркет'],['Что видит покупатель','wbq:Вопросы о составе','wh:Отзывы Wildberries','yq:Вопрос о цене','yf:Отзывы на Маркете'],['Поисковый спрос','adhoc:Адеметикс','component:Адеметионин 400 мг','wy:Подборка Маркета']],
 [['Сайт и программа лояльности','gep:Сайт бренда','geb:Где купить','gloy:Лояльность','gtg:Telegram','gpdf:Инструкция','doctor:Специалистам'],['Витрины и магазины','gozon:Ozon','gwb:Wildberries','gshop:Максавит','gp:Планета здоровья'],['Онлайн-аптеки','ut:Ютека','gap:Аптека.ру','gz:Здравсити','gb:Будь Здоров!','gm:Мегаптека']],
 [['Сайт и партнёры','dr:Интернет-магазин','dc:Каталог','dchoose:Подбор продуктов','blog:Блог','partner:Партнёрская программа','dmail:Рассылка','dcontact:Контакты','dabout:О бренде'],['Каналы и публикации','dtg:Telegram автора','dtglab:Telegram бренда','vk:ВКонтакте','video:YouTube','podcast:Подкаст','feed:Выход новинки','choice:Две ссылки в посте','discount:Повторный заказ'],['Где купить','doz:Ozon','dwb:Wildberries','dya:Яндекс Маркет','dym:Магний на Маркете','dmp:Карточка на сайте','ratings:Отзывы о магазине']]
];
const leads=[
 ['oz:Ozon','wb:Wildberries','ya:Яндекс Маркет','wbq:Вопросы','wh:Отзывы'],
 ['gep:Сайт','gozon:Ozon','gwb:Wildberries','ut:Ютека','gap:Аптека.ру','gloy:Лояльность','gtg:Telegram'],
 ['dr:Магазин','dtg:Telegram','vk:ВКонтакте','video:YouTube','doz:Ozon','dwb:Wildberries','partner:Партнёры']
];
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const href=(url,name,cl='')=>'<a class="out '+cl+'" target="_blank" rel="noopener noreferrer" href="'+esc(url)+'">'+esc(name)+'<span aria-hidden="true">↗</span></a>';
const brandLink=t=>{let [key,cap]=t.split(':');if(!refs[key])throw Error(key);return href(refs[key],cap)};
function directory(i){
 const groups=directories[i];
 pop('<h3>'+comparisons[i][0]+'</h3><div class="directory">'+groups.map(([group,...items])=>'<div><h4>'+group+'</h4>'+items.map(brandLink).join('')+'</div>').join('')+'</div>','wide')
}
// A lit point needs a specific, observable example.
const evidence=[
 {yandex:'wy',organic:'wy',ozon:'oz',wild:'wb',yaMarket:'ya',mphoto:'wb',mchar:'ya',mtext:'wb',mgallery:'wb',mtitle:'ya',reviews:'wh',questions:'wbq',ratings:'yf'},
 {organic:'ut',landing:'gep',pdp:'gep',buywhere:'geb',proofdocs:'gpdf',pro:'doctor',contact:'gep',tg:'gtg',ozon:'gozon',wild:'gwb',mega:'geb',apteka:'gap',uteka:'ut',zdrav:'gz',bud:'gb',megapt:'gm',aggreg:'ut',reviews:'ut',ratings:'ut',loyalty:'gloy',discount:'gloy'},
 {vk:'vk',tg:'dtg',yt:'video',podcasts:'podcast',post:'vk',articles:'blog',blog:'blog',doctors:'partner',amb:'partner',promo:'partner',cpa:'partner',attrib:'partner',insertion:'choice',infl:'partner',landing:'dr',webstore:'dr',catalog:'dc',pdp:'dmp',matcher:'dchoose',sitesearch:'dr',contact:'dcontact',pay:'dr',ozon:'doz',wild:'dwb',yaMarket:'dya',mphoto:'dwb',mchar:'dym',mtext:'dwb',mgallery:'dwb',mtitle:'dym',storefront:'dya',reviews:'ratings',ratings:'ratings',mail:'dmail',discount:'discount',loyalty:'discount',shopout:'choice',native:'choice',utm:'discount'}
];
const platform={
 yandex:'https://ya.ru/',google:'https://www.google.com/',core:wordURL('адеметионин'),cluster:wordURL('БАД для печени'),webmaster:'https://webmaster.yandex.ru/',
 direct:'https://direct.yandex.ru/',ads:'https://ads.google.com/',rsya:'https://partner.yandex.ru/',gdn:'https://ads.google.com/',
 vkads:'https://ads.vk.com/',tgads:'https://ads.telegram.org/',prog:'https://yandex.ru/adv/products/display',
 vk:'https://vk.com/',insta:'https://www.instagram.com/',ok:'https://ok.ru/',tt:'https://www.tiktok.com/',pinterest:'https://www.pinterest.com/',fb:'https://www.facebook.com/',li:'https://www.linkedin.com/',xnet:'https://x.com/',threads:'https://www.threads.com/',reddit:'https://www.reddit.com/',weibo:'https://weibo.com/',xiaohongshu:'https://www.xiaohongshu.com/',
 tg:'https://telegram.org/',max:'https://max.ru/',whats:'https://www.whatsapp.com/',wechat:'https://www.wechat.com/',viber:'https://www.viber.com/',chatbot:'https://core.telegram.org/bots',miniapp:'https://core.telegram.org/bots/webapps',
 yt:'https://www.youtube.com/',vkvideo:'https://vkvideo.ru/',rutube:'https://rutube.ru/',shorts:'https://www.youtube.com/shorts/',vkclips:'https://vk.com/clips',reels:'https://www.instagram.com/reels/',podcasts:'https://podcasts.apple.com/',zen:'https://dzen.ru/',
 appstore:'https://apps.apple.com/',gplay:'https://play.google.com/store/apps',rustore:'https://www.rustore.ru/',appgallery:'https://appgallery.huawei.com/',
 ozon:'https://www.ozon.ru/',wild:'https://www.wildberries.ru/',yaMarket:'https://market.yandex.ru/',mega:'https://megamarket.ru/',apteka:'https://apteka.ru/',uteka:'https://uteka.ru/',zdrav:'https://zdravcity.ru/',bud:'https://www.budzdorov.ru/',eapteka:'https://www.eapteka.ru/',megapt:'https://megapteka.ru/',
 metrika:'https://metrika.yandex.ru/',ga:'https://analytics.google.com/',appanalytics:'https://appmetrica.yandex.ru/',micro:'https://schema.org/Product',speed:'https://pagespeed.web.dev/',techseo:'https://developers.google.com/search/docs?hl=ru'
};
const methodExamples={buywhere:'geb',pro:'doctor',webstore:'dr',loyalty:'gloy',discount:'discount',mail:'dmail',promo:'partner',amb:'partner',doctors:'partner',cpa:'partner',blog:'blog',articles:'blog',shopout:'choice',insertion:'choice',reviews:'wh',questions:'wbq',ratings:'ratings',mphoto:'dwb',mgallery:'dwb',profile:'dr',matcher:'dchoose',catalog:'dc',proofdocs:'gpdf',mchar:'ya',mtitle:'ya',landing:'gep',pdp:'dmp'};
function toolLinks(t){
 let links=[];
 if(platform[t.key])links.push(href(platform[t.key],t.key==='cluster'||t.key==='core'?'Вордстат':'Открыть сервис'));
 for(let i=0;i<3;i++){let tag=evidence[i][t.key];if(tag)links.push(href(refs[tag],['Адеметикс','Гепарамакс Форте','Dr. Zubareva'][i]))}
 if(!links.length&&methodExamples[t.key])links.push(href(refs[methodExamples[t.key]],'Пример'));
 if(!links.length)links.push(href('https://yandex.ru/search/?text='+encodeURIComponent(sectors[t.k].title+' '+t.name+' примеры'),'Примеры в поиске'));
 return links.join('')
}
