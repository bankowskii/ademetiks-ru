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
 gya:'https://market.yandex.ru/card/geparamaks-forte-n30-tabl-massoy-1000mg/103262293520',
 gmega:'https://megamarket.ru/catalog/details/geparamaks-forte-ademetionin-400-mg-100058655591/',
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
 dinsta:'https://www.instagram.com/doctor_zubareva/',dmax:'https://max.ru/doctor_zubareva',
 dtg:'https://t.me/doctor_zubareva',dtglab:'https://t.me/doctor_zubareva_lab',
 dya:'https://market.yandex.ru/business--dr-zubareva/57425322',
 dym:'https://market.yandex.ru/card/magniy-tsitrat-dr-zubareva--zubareva-bad-300-mg/102046848952',
 dwb:'https://www.wildberries.ru/catalog/158906715/detail.aspx',
 doz:'https://www.ozon.ru/product/magniy-tsitrat-dr-zubareva-tsitrat-magniya-300-mg-s-vitaminom-c-lyuteinom-rutinom-i-zeaksantinom-984128378/',
 dmega:'https://megamarket.ru/catalog/details/citrat-magniya-300-mg-drzubareva-vitaminy-dlya-nervnoy-sistemy-60-kapsul-700008364822/',
 dut:'https://uteka.ru/product/dr-zubareva-magniy-406396/',
 dap:'https://apteka.ru/moskovskii/product/dr-zubareva-magnij-60-sht-kapsuly-massoj-600-mg-68db6f657c2bfa75943842af/',
 dmp:'https://doctorzubareva.store/catalog/vitaminy_dr_zubareva_/514/',
 dmail:'https://doctorzubareva.store/#:~:text='+encodeURIComponent('подписаться на рассылку'),
 podcast:'https://podcasts.apple.com/lu/podcast/podcast/id1690389361/episodes',
 mishido:'https://www.wildberries.ru/catalog/165750308/detail.aspx',
 adhoc:wordURL('Адеметикс'), component:wordURL('адеметионин 400 мг')
};
const directories=[
 [['Маркетплейсы','oz:Ozon','wb:Wildberries','ya:Яндекс Маркет'],['Что видит покупатель','wbq:Вопросы о составе','wh:Отзывы Wildberries','yq:Вопрос о цене','yf:Отзывы на Маркете'],['Поисковый спрос','adhoc:Адеметикс','component:Адеметионин 400 мг','wy:Подборка Маркета']],
 [['Сайт и программа лояльности','gep:Сайт бренда','geb:Где купить','gloy:Лояльность','gtg:Telegram','gpdf:Инструкция','doctor:Специалистам'],['Витрины и магазины','gozon:Ozon','gwb:Wildberries','gya:Яндекс Маркет','gmega:Мегамаркет'],['Онлайн-аптеки','ut:Ютека','gap:Аптека.ру','gz:Здравсити','gb:Будь Здоров!','gm:Мегаптека','gshop:Максавит','gp:Планета здоровья']],
 [['Сайт и партнёры','dr:Интернет-магазин','dc:Каталог','dchoose:Подбор продуктов','blog:Блог','partner:Партнёрская программа','dmail:Рассылка','dcontact:Контакты','dabout:О бренде'],['Каналы и публикации','dtg:Telegram автора','dtglab:Telegram бренда','vk:ВКонтакте бренда','video:YouTube бренда','dinsta:Instagram автора','dmax:MAX автора','podcast:Подкаст','feed:Выход новинки','choice:Две ссылки в посте','discount:Повторный заказ'],['Где купить','doz:Ozon','dwb:Wildberries','dya:Яндекс Маркет','dmega:Мегамаркет','dut:Ютека','dap:Аптека.ру','dym:Магний на Маркете','dmp:Карточка на сайте','ratings:Отзывы о магазине']]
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
// Link only to a platform or a specific example. No generated search fallback.
const platforms={
 yaSearch:'https://ya.ru/',google:'https://www.google.com/',alice:'https://alice.yandex.ru/',
 direct:'https://b2b.yandex.ru/adv/products/campaign-master/prodvizhenie-v-poiske',vkads:'https://ads.vk.com/',
 media:'https://b2b.yandex.ru/adv/products/medijnaya-reklama',
 ozads:'https://seller.ozon.ru/media/news/reklama-na-ozon-dlya-biznesa/',marketAds:'https://yandex.ru/support/marketplace/ru/marketing/campaigns',
 vkHome:'https://vk.com/',instagram:'https://www.instagram.com/',ok:'https://ok.ru/',tiktok:'https://www.tiktok.com/',
 omax:'https://max.ru/',yt:'https://www.youtube.com/',
 vkvideo:'https://vkvideo.ru/',rutube:'https://rutube.ru/',zen:'https://dzen.ru/',
 app:'https://www.rustore.ru/catalog/app/ru.apteka',mini:'https://dev.vk.ru/mini-apps/overview',
 pharm:'https://pharmvestnik.ru/',health:'https://health.mail.ru/',pressfeed:'https://pressfeed.ru/',
 mediaexample:'https://health.mail.ru/news/3937485-mediaproekty-vk-zapustili-specproekt-ko-dnyu-rossii/',
 authors:'https://perfluence.net/',metrika:'https://metrika.yandex.ru/',mpstats:'https://mpstats.io/',
 monitoring:'https://brandanalytics.ru/',
 word:wordURL('адеметионин'),liver:wordURL('БАД для печени')
};
const channels={
 yandex:'yaSearch:Яндекс|word:Вордстат',google:'google:Google',mseo:'component:Адеметионин 400 мг|wy:Выдача Маркета|wb:Wildberries',ai:'alice:Алиса',
 context:'direct:Яндекс Директ|component:Спрос в Вордстате',target:'vkads:VK Реклама',display:'media:Яндекс Директ',promo:'choice:Пример в Telegram|feed:Запуск продукта',retail:'marketAds:Яндекс Маркет|ozads:Ozon',
 vk:'vk:Dr. Zubareva|vkHome:ВКонтакте',tg:'dtglab:Dr. Zubareva|gtg:Гепарамакс Форте|choice:Пример поста',
 insta:'dinsta:Наталья Зубарева|instagram:Instagram',tt:'tiktok:TikTok',yt:'video:Наталья Зубарева|yt:YouTube',zen:'zen:Дзен',ok:'ok:Одноклассники',max:'dmax:Наталья Зубарева|omax:MAX',
 pressmedia:'pharm:Фармвестник|health:Здоровье Mail',expert:'pressfeed:Запросы журналистов',special:'mediaexample:Спецпроект Здоровья Mail',
 landing:'gep:Гепарамакс Форте|geb:Где купить',webstore:'dr:Dr. Zubareva|dc:Каталог',
 articles:'zen:Дзен|blog:Статьи Dr. Zubareva',video:'video:YouTube Зубаревой|vkvideo:VK Видео|rutube:RUTUBE',
 blog:'blog:Блог Dr. Zubareva',podcasts:'podcast:Подкаст Зубаревой',
 ozon:'oz:Адеметикс|gozon:Гепарамакс Форте|doz:Dr. Zubareva',wild:'wb:Адеметикс|gwb:Гепарамакс Форте|dwb:Dr. Zubareva',
 yaMarket:'ya:Адеметикс|gya:Гепарамакс Форте|dya:Dr. Zubareva',mega:'gmega:Гепарамакс Форте|dmega:Dr. Zubareva',commerce:'geb:Где купить Гепарамакс|dc:Каталог Dr. Zubareva',
 apteka:'ut:Ютека|gap:Аптека.ру|gz:Здравсити',
 infl:'authors:Perfluence|choice:Пост со ссылками',doctors:'dtg:Наталья Зубарева|video:Видеоканал',partner:'partner:Программа Dr. Zubareva',
 nativeapp:'app:Приложение Аптека.ру',miniapp:'mini:VK Mini Apps',
 demand:'word:Адеметионин|component:400 мг|liver:БАД для печени|adhoc:Адеметикс',web:'metrika:Яндекс Метрика',sales:'mpstats:MPSTATS|partner:Промокоды Dr. Zubareva',
 orm:'monitoring:Brand Analytics|ratings:Отзывы о магазине',serm:'yf:Яндекс Маркет|wh:Wildberries',reviews:'wbq:Вопросы на Wildberries|wh:Отзывы|yq:Вопрос о цене',
 mail:'dmail:Рассылка Dr. Zubareva',loyalty:'gloy:Гепарамакс Форте|discount:Повторный заказ'
};
function toolLinks(t){
 return channels[t.key].split('|').map(v=>{
  const [id,label]=v.split(':'),url=refs[id]||platforms[id];
  if(!url)throw Error('Missing link '+id);
  return href(url,label)
 }).join('')
}
for(const t of toolList)if(!channels[t.key])throw Error('Missing example '+t.key);
