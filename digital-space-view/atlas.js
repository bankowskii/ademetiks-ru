'use strict';
// Hubs are the working disciplines. Their branches can share a platform.
const branches=[
 ['SEO',174,188,'seo ai',[
  ['Яндекс',98,127,'yandex'],['Google',255,132,'google'],['Семантическое ядро',144,255,'core'],['Поиск с ИИ',304,221,'ai']]],
 ['Реклама',565,183,'context target display retail',[
  ['Контекстная реклама',453,115,'context'],['Таргетированная реклама',695,117,'target'],['Медийная реклама',447,247,'display'],['Retail Media',675,243,'retail']]],
 ['SMM',1023,176,'social messages video content',[
  ['ВКонтакте',928,115,'vk'],['Telegram',1080,110,'tg'],['Instagram',1190,162,'insta'],['YouTube',1146,230,'yt'],['Дзен',1007,250,'zen'],['Одноклассники',875,197,'ok']]],
 ['PR',1407,206,'press',[
  ['СМИ',1340,128,'pressmedia'],['Эксперты',1500,146,'expert'],['Спецпроекты',1429,276,'special'],['Интервью',1286,237,'interview']]],
 ['Сайты',326,368,'sites',[
  ['Сайт бренда',173,324,'landing'],['Интернет-магазин',425,306,'webstore'],['Мобильная версия',454,425,'mobileweb'],['Где купить',129,412,'buywhere']]],
 ['Контент-маркетинг',1255,361,'content video',[
  ['Статьи',1115,303,'articles'],['Блог',1438,338,'blog'],['Подкасты',1440,414,'podcasts'],['Видео',1141,432,'video']]],
 ['Онлайн-продажи',283,536,'market commerce',[
  ['Ozon',110,487,'ozon'],['Wildberries',238,466,'wild'],['Яндекс Маркет',427,496,'yaMarket'],['Интернет-аптеки',390,595,'commerce'],['Карточки',147,592,'mseo']]],
 ['Авторы и партнёры',1290,536,'authors',[
  ['Блогеры',1155,491,'infl'],['Врачи',1481,487,'doctors'],['Амбассадоры',1445,589,'amb'],['Промокоды',1199,605,'promo']]],
 ['Приложения',186,710,'apps',[
  ['App Store',92,657,'appstore'],['Google Play',266,643,'gplay'],['RuStore',124,782,'rustore'],['ASO',309,761,'aso']]],
 ['Аналитика',542,694,'data',[
  ['Метрика',446,639,'metrika'],['UTM-метки',694,648,'utm'],['Воронка продаж',466,774,'funnel'],['Атрибуция',670,766,'attrib']]],
 ['Управление репутацией',1002,706,'orm serm',[
  ['SERM',886,632,'serm'],['Мониторинг',1075,643,'mentions'],['Отзывы',913,784,'reviews'],['Вопросы',1082,775,'questions']]],
 ['CRM и лояльность',1401,705,'crm',[
  ['Рассылки',1285,651,'mail'],['Бонусы',1491,639,'rewards'],['Повторный заказ',1324,777,'nextorder'],['Скидки',1501,779,'discount']]]
].map(([title,x,y,ids,twigs],i)=>({title,x,y,ids:ids.split(' '),twigs,i}));
const branchOf=s=>[0,1,1,1,2,2,5,5,3,7,4,8,6,1,6,10,10,11,9,0][s.k];
const atlasPalette=['119,215,255','129,155,255','166,155,255','244,194,139','127,187,255','155,210,255','133,171,255','249,196,154','181,170,255','115,211,242','141,172,255','182,168,250'];
const ties=[[0,1],[0,4],[1,2],[1,4],[2,3],[2,5],[3,5],[4,6],[5,7],[6,8],[6,9],[7,10],[7,11],[8,9],[9,10],[10,11]];
const smallOrder=[0,1,2,3,4,5,6,7,8,9,10,11];
const mobileCenters=[[82,199],[299,195],[128,303],[337,310],[81,397],[287,390],[115,478],[311,475],[68,561],[245,562],[147,645],[325,650]];
const mobileSubs=[
 [['Яндекс',53,238,'yandex'],['Google',129,229,'google']],
 [['Контекстная',221,158,'context'],['Таргетированная',331,153,'target'],['Медийная',312,240,'display']],
 [['ВКонтакте',57,264,'vk'],['Telegram',143,263,'tg'],['Instagram',220,280,'insta'],['YouTube',189,340,'yt'],['Дзен',74,344,'zen']],
 [['СМИ',355,273,'pressmedia'],['Эксперты',328,345,'expert']],
 [['Магазин',125,431,'webstore']],[['Статьи',239,430,'articles'],['Видео',354,427,'video']],
 [['Ozon',54,519,'ozon'],['WB',134,513,'wild'],['Аптеки',199,501,'commerce']],
 [['Промокоды',308,521,'promo']],[],[['Метрика',331,573,'metrika']],
 [['SERM',75,603,'serm'],['Отзывы',170,596,'reviews']],[['Email',349,609,'mail']]
];
const brandLabels=[
 {0:'Поиск',6:'Маркетплейсы',10:'Отзывы и вопросы'},
 {0:'Поиск',2:'Telegram',4:'Сайт бренда',6:'Магазины и аптеки',10:'Отзывы',11:'Лояльность'},
 {1:'Реклама',2:'Соцсети',4:'Интернет-магазин',5:'Контент',6:'Маркетплейсы',7:'Партнёры',9:'Аналитика',10:'Отзывы',11:'Лояльность'}
];
const brandHot=[
 {0:['yandex','wy'],6:['ozon','oz'],10:['reviews','wh']},
 {0:['organic','ut'],2:['tg','gtg'],4:['landing','gep'],6:['uteka','geb'],10:['reviews','ut'],11:['loyalty','gloy']},
 {1:['native','choice'],2:['vk','vk'],4:['webstore','dr'],5:['blog','blog'],6:['ozon','doz'],7:['amb','partner'],9:['attrib','partner'],10:['ratings','ratings'],11:['loyalty','discount']}
];
const brandTwigs=[
 [['Ozon',121,448,6,'oz'],['Wildberries',468,439,6,'wb'],['Яндекс Маркет',307,664,6,'ya'],['Вопросы о цене',1224,569,10,'yq']],
 [['Ozon',128,422,6,'gozon'],['Wildberries',501,444,6,'gwb'],['Ютека',169,700,6,'ut'],['Аптека.ру',458,685,6,'gap'],['Специалистам',523,273,4,'doctor'],['Купоны',1416,555,11,'gtg']],
 [['Telegram',842,87,2,'dtg'],['ВКонтакте',1247,106,2,'vk'],['YouTube',1441,218,5,'video'],['Блог',1479,401,5,'blog'],['Ozon',102,682,6,'doz'],['Wildberries',322,681,6,'dwb'],['Промокоды',1435,610,7,'partner'],['Рассылка',1414,801,11,'dmail']]
];
const directSets=branches.map(b=>b.ids.flatMap(id=>sectorsById[id].items).filter(t=>branchOf(sectors[t.k])===b.i));
const hubMap=$('#map'),atlasNodes=$('#nodes'),sectorBox=$('#sector-view');
let viewState=null,atlasData=[],atlasMesh=[],atlasStep=0,atlasActive='',atlasHover=-1,atlasSheet,atlasSheetKey='',lastPoint=0,atlasFly=null;
const atlasColor=atlasPalette.map(c=>halo(c));
const groupFor=t=>branchOf(sectors[t.k]);
const branchHit=(index,p)=>p===0?directSets[index].some(t=>t.offer):!!brandHot[p-1]?.[index];
function tapName(key){return toolsByKey[key]?.name||sectorsById[key]?.title||key}
const areaByKey=key=>sectorsById[key]||sectors[toolsByKey[key]?.k];
function shining(key,p=page){
 let t=toolsByKey[key];
 if(t)return p===0?!!t.offer:!!evidence[p-1]?.[key];
 return !!sectorsById[key]?.items.some(a=>p===0?a.offer:evidence[p-1]?.[a.key])
}
function makePoint({x,y,key,id=-1,tone=0,family='spark',name='',lit=false,target='',hub=-1,tap='',parent=-1,quiet=false,z=null}){
 let d={x,y,z:z??(rnd()-.5)*.8,key,id,tone,family,name,lit,target,hub,tap,parent,quiet},n=atlasData.length;
 atlasData.push(d);
 if(parent>=0)atlasMesh.push([parent,n]);
 if(name){
  let btn=document.createElement('button');btn.className='node '+family+(lit?' lit':'')+(quiet?' quiet':'');
  if(id>=0)btn.dataset.hub=id;
  btn.dataset.key=key;btn.setAttribute('aria-label',name);
  btn.innerHTML='<span>'+esc(name)+'</span>';d.btn=btn;
  btn.onpointerenter=btn.onfocus=()=>{atlasHover=n;if(reduced.matches)paint(performance.now())};
  btn.onpointerleave=btn.onblur=()=>{if(atlasHover===n)atlasHover=-1;if(reduced.matches)paint(performance.now())};
  btn.onclick=()=>atlasClick(d);atlasNodes.append(btn)
 }
 return n
}
function atlasClick(d){
 if(viewState){selectStar(d.key);return}
 if(page>0){
  const source=d.target||brandHot[page-1]?.[d.hub]?.[1];
  if(source)brandPoint(d.name,source);return
 }
 let g=branches[d.hub],s=areaByKey(d.tap)||sectorsById[g.ids[0]];
 jumpIn(s,d.tap,d.hub,d.x,d.y)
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
function seedSky(){
 let old=seed;seed=30493;
 atlasData=[];atlasMesh=[];atlasNodes.replaceChildren();atlasHover=-1;
 let phone=mobile(),base=page===0,mini=page>0&&!viewState,centers=[];
 if(viewState)seedBranch();
 else{
  branches.forEach(({title,x,y,twigs,i},index)=>{
   if(phone&&!mini){[x,y]=mobileCenters[i];twigs=mobileSubs[i]}
   let on=branchHit(i,page),label=mini?brandLabels[page-1][i]||'':title;
   let a=makePoint({x,y,key:'hub-'+i,id:i,hub:i,tone:i,name:label,lit:on,family:'hub',z:(rnd()-.5)*.36});centers.push(a);
   let named=[],markers={};
   if(mini)twigs=phone?[]:brandTwigs[page-1].filter(t=>t[3]===i).map(t=>[t[0],t[1],t[2],t[4]]);
   for(let [name,sx,sy,tap] of twigs){
    let pt=makePoint({x:sx,y:sy,key:tap,name,lit:mini||shining(tap),target:mini?tap:'',tap,hub:i,tone:i,family:'twig',parent:a,z:(rnd()-.5)*.4});
    named.push(pt);markers[tap]=pt
   }
   let tips=named.length?named:[a],scope=directSets[i];
   let last=[];
   scope.forEach((item,j)=>{
    if(!mini&&markers[item.key])return;
    let c=markers[sectors[item.k].id]??tips[j%tips.length],u=atlasData[c];
    let angle=(j+1)*2.39996323+i*1.41,rad=(.25+.75*rnd()**.59)*(phone&&!mini?37:80);
    let b=.32+.5*rnd(),dx=x*(1-b)+u.x*b+M.cos(angle)*rad*1.06,dy=y*(1-b)+u.y*b+M.sin(angle)*rad*.77;
    let l=shining(item.key);
    let par=(j>tips.length&&j%3===0)?last[j-tips.length]:c;
    let n=makePoint({x:dx,y:dy,key:item.key,parent:par??a,hub:i,tone:i,lit:l,z:(rnd()-.5)*.94});last.push(n);
   });
  });
  ties.forEach(([a,b])=>atlasMesh.push([centers[a],centers[b],true]));
  if(mini){
   let up=centers.filter((_,k)=>branchHit(k,page));
   for(let j=1;j<up.length;j++)atlasMesh.push([up[j-1],up[j],false,true])
  }
 }
 seed=old;atlasStep=performance.now();
}
function seedBranch(){
 let s=viewState.s,g=viewState.g,phone=mobile(),coords=phone?[
 [67,223],[206,214],[347,229],[93,290],[239,289],
 [347,336],[56,369],[188,355],[301,408],[129,439],
 [69,477],[209,491],[348,479],[114,541],[292,539]
 ]:[
 [639,205],[933,172],[1235,193],[1466,268],[761,338],
 [1124,321],[1323,424],[632,459],[937,451],[1138,542],
 [1459,583],[683,618],[926,693],[1186,715],[1444,724]
 ];
 let trails=phone?[[0,1],[1,2],[0,3],[1,4],[2,5],[3,4],[3,6],[4,7],[5,8],[7,8],[6,9],[9,10],[7,9],[8,12],[9,11],[11,12],[10,13],[11,13],[11,14],[12,14]]:[[0,1],[0,4],[1,2],[1,5],[2,3],[2,5],[3,6],[4,5],[4,7],[4,8],[5,6],[5,8],[6,9],[6,10],[7,11],[8,11],[8,9],[9,10],[9,13],[10,14],[11,12],[12,13],[13,14]];
 s.items.forEach((t,i)=>{
  let [x,y]=coords[i],n=makePoint({x,y,key:t.key,lit:!!t.offer,tone:g.i,hub:g.i,name:t.name,family:'leaf',z:(rnd()-.5)*.45})
 });
 atlasMesh=trails;
}
function toggleSky(){
 hubMap.classList.toggle('dim',focusBase&&!viewState);
 $('#focus').setAttribute('aria-pressed',String(focusBase));
 $('#focus').childNodes[1].nodeValue=focusBase?'Весь промомикс ':'С чего начнём ';
 document.body.classList.toggle('planned',focusBase);
}
function jumpIn(s,key,groupIndex,x,y){
 if(!s)return;
 if(dialog.open)dialog.close();
 let g=branches[groupIndex]||branches[branchOf(s)];
 if(!g.ids.includes(s.id))g=branches[branchOf(s)];
 let origin=mobile()?mobileCenters[g.i]:[g.x,g.y];
 let prev=viewState;
 viewState={s,g};
 atlasFly={x:x??origin[0],y:y??origin[1],in:true,skip:!!prev};
 document.body.classList.add('zoomed');sectorBox.hidden=false;
 let choices=g.ids.map(id=>sectorsById[id]);
 let short={social:'Соцсети',messages:'Мессенджеры',content:'Контент',video:'Видео',context:'Контекстная',target:'Таргетированная',display:'Медийная',retail:'На маркетплейсах',seo:'SEO',ai:'Поиск с ИИ',market:'Маркетплейсы',commerce:'Магазины и аптеки',orm:'ORM',serm:'SERM'};
 sectorBox.innerHTML='<button data-space="back" class="backsky">'+icon('arr')+' Весь промомикс</button><div class="sector-about"><small>'+esc(g.title)+'</small><h2>'+esc(s.title)+'</h2><p>'+esc(s.goal)+'</p><div class="branch-tabs">'+(choices.length>1?choices.map(c=>'<button data-branch="'+c.id+'" aria-pressed="'+(s===c)+'">'+esc(short[c.id]||c.title)+'</button>').join(''):'')+'</div></div><div id="star-info" aria-live="polite"></div><button class="lookup" data-space="index">'+icon('lens')+' Все инструменты</button>';
 if(g.title===s.title)sectorBox.querySelector('small').hidden=true;
 toggleSky();seedSky();resizeMap();selectStar(toolsByKey[key]&&toolsByKey[key].k===s.k?key:s.items[0].key);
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
 history.replaceState(null,'','#1/'+viewState.s.id+'/'+key);paint(performance.now())
}
function closeSky(){
 let p=viewState;
 if(!p)return;
 viewState=null;sectorBox.hidden=true;sectorBox.innerHTML='';document.body.classList.remove('zoomed');atlasActive='';
 let o=mobile()?mobileCenters[p.g.i]:[p.g.x,p.g.y];
 atlasFly={x:o[0],y:o[1],in:false};history.replaceState(null,'','#1');
 toggleSky();seedSky();resizeMap();paint(performance.now())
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

// Cached dust cloud plus live perspective projection for stars and connecting paths.
function spiral(phone,wide){
 const tag=phone+'-'+wide;
 if(atlasSheetKey===tag)return atlasSheet;
 const layer=document.createElement('canvas'),sw=phone?840:1900,sh=phone?1630:1068;
 layer.width=sw;layer.height=sh;let c=layer.getContext('2d');
 c.globalCompositeOperation='lighter';let old=seed;seed=2591;
 let randomNormal=()=>rnd()+rnd()+rnd()+rnd()-2;
 let haze=[halo('25,55,160'),halo('60,65,161'),halo('27,92,155'),halo('52,40,123'),halo('92,67,48')];
 const arms=phone?3:4;
 for(let i=0;i<47000;i++){
  let large=i<3300,arm=i%arms,t=rnd(),R=(.29+t*.92+randomNormal()*.074),a=arm*TAU/arms+M.log(R)*1.92+randomNormal()*(.13+.16*t);
  let u=R*M.cos(a),v=R*M.sin(a);
  let x=sw*(.5+.503*u-.06*v),y=sh*(.51+.489*v-.06*u);
  if(wide)x=sw*.66+(x-sw*.5)*.8;
  if(!phone&&!wide&&x>sw*.332&&x<sw*.668&&y>sh*.29&&y<sh*.73&&rnd()>.12)continue;
  if(large){
   let r=(rnd()**2*.067+.009)*sw;
   c.globalAlpha=.015+rnd()**2*.07;c.drawImage(haze[(arm+(rnd()<.17?1:0))%5],x-r,y-r,r*2,r*2)
  }else{
   let d=(.3+2.35*rnd()**7)*sw/1720;
   c.globalAlpha=.06+rnd()**3*.62;c.fillStyle=arm===2?'#99d6ff':arm===3?'#c2bbff':i%9?'#b9ccff':'#ffe1bb';c.fillRect(x,y,d,d)
  }
 }
 c.globalAlpha=1;atlasSheet=layer;atlasSheetKey=tag;seed=old;return layer
}
function drawAtlas(time){
 const small=mobile(),mini=page>0,zoom=!!viewState,ph=small&&!mini,sw=ph?420:1600,sh=ph?815:900,now=reduced.matches?0:time/1000;
 let dx=w/sw,dy=h/sh;
 let progress=reduced.matches?1:M.max(0,M.min(1,(time-atlasStep)/(atlasFly?.skip?500:990)));
 let ease=1-(1-progress)**3,burst=M.sin(progress*M.PI);
 let expanded=atlasFly&&progress<1,fade=expanded&&zoom?ease:1;
 let v=expanded&&zoom?ease:1,pr=expanded&&!zoom?1-ease:0;
 const tA=now*.12,S=M.sin(tA)*.043+px*.065+burst*.103,T=M.cos(tA*.79)*.026-py*.05+burst*.075;
 lines.clearRect(0,0,w,h);lines.save();
 const sheet=spiral(ph,zoom);
 lines.globalAlpha=(mini?.15+page*.09:zoom?.6:1)*(focusBase&&!zoom?.55:1);
 lines.save();lines.translate(w*.5,h*.5);lines.rotate(M.sin(now*.043)*.035+burst*.056);
 let magn=1.03+burst*.16+pr*.32;
 lines.drawImage(sheet,-w*.5*magn+px*11,-h*.5*magn+py*9,w*magn,h*magn);lines.restore();
 const rr=ph?.63:mini?(small?.42:.75):1;
 let tms=1-fade,side=ph?1:.96;
 const points=atlasData.map((p,j)=>{
   const {x,y,z,btn}=p;
   let cx=x-sw*.5,cy=y-sh*.5,depth=(cx/sw)*S+(cy/sh)*T+z*.13;
   let k=reduced.matches?1:1-depth*.069;
   let xx=cx*k+sw*.5,yy=cy*k+sh*.5;
   if(!reduced.matches){xx+=(z*S*sw*.23+M.cos(j*2.7+now*.36)*.0014*sw)*side;yy+=z*T*sh*.19+M.sin(now*.48+j)*.002*sh}
   if(expanded){
    if(zoom&&!atlasFly.skip){xx=atlasFly.x+(xx-atlasFly.x)*v;yy=atlasFly.y+(yy-atlasFly.y)*v}
    if(!zoom){xx+=(xx-atlasFly.x)*pr*.55;yy+=(yy-atlasFly.y)*pr*.55}
   }
   xx*=dx;yy*=dy;
   if(btn){
    btn.style.transform='translate3d('+xx.toFixed(2)+'px,'+yy.toFixed(2)+'px,0)';
    if(expanded)btn.style.setProperty('--reveal',M.max(0,1-tms*3-pr*1.35).toFixed(2));else if(btn.style.getPropertyValue('--reveal'))btn.style.removeProperty('--reveal')
   }
   return [xx,yy,k]
 });
 let selected=atlasData[atlasHover],inFocus=focusBase&&!zoom;
 const high=mini||inFocus;
 lines.lineCap='round';
 for(let j=0;j<atlasMesh.length;j++){
  const [a,b,long,direct]=atlasMesh[j];if(!points[a]||!points[b])continue;
  let p=atlasData[a],q=atlasData[b],sharp=p.family!=='spark'&&q.family!=='spark',pale=high&&(!p.lit||!q.lit);
  let hot=selected&&(atlasHover===a||atlasHover===b||selected.hub===p.hub&&!zoom&&sharp);
  let [x,y]=points[a],[X,Y]=points[b];
  lines.strokeStyle=hot?'#fff':direct?'#85bbff':'rgb('+atlasPalette[p.tone]+')';
  lines.globalAlpha=(hot?.98:direct?.88:pale?.16:long?.26:sharp?.78:mini?.65:.44)*fade;
  lines.lineWidth=rr*(hot?2.45:direct?2.15:sharp?(zoom?1.45:1.55):1.03);lines.beginPath();lines.moveTo(x,y);lines.lineTo(X,Y);lines.stroke();
  if(sharp&&!pale&&!reduced.matches&&(!long||j%3===0)){
   const t=(now*(long?.14:.24)+(a*.31+b*.572))%1;
   let r=(long?4:6)*rr;lines.globalAlpha=.88*fade;lines.drawImage(pearl,x+(X-x)*t-r,y+(Y-y)*t-r,2*r,2*r)
  }
 }
 for(let j=0;j<atlasData.length;j++){
  let d=atlasData[j],[x,y,k]=points[j],major=d.family==='hub',particle=d.family==='spark',hover=atlasHover===j||zoom&&atlasActive===d.key,dim=high&&!d.lit;
  let col=atlasColor[d.tone],blink=1+M.sin(now*1.6+j*2.01)*.12;
  let r=(major?62:particle?(d.lit?16:9):(zoom?38:29))*(dim?.44:1)*rr*k*blink*(hover?1.23:1);
  let al=(hover?1:dim?(particle?.15:mini?.19:.25):particle?.87:1)*fade;
  if(major&&!dim){
   lines.globalAlpha=al*.48;lines.drawImage(col,x-r*1.9,y-r*1.9,r*3.8,r*3.8)
  }
  if(!particle||d.lit&&!dim){
   flare(lines,x,y,r,col,al);
   if(!particle)flare(lines,x,y,r*.54,pearl,al);
  }else{
   lines.globalAlpha=al;lines.fillStyle='#bad5ff';lines.beginPath();lines.arc(x,y,M.max(.64,r*.175),0,TAU);lines.fill()
  }
  if((!dim&&(major||zoom&&d.lit)||hover)&&!particle){
   lines.globalAlpha=al*.79;lines.strokeStyle=hover?'#fff':'rgb('+atlasPalette[d.tone]+')';
   lines.lineWidth=hover?1.7:1;lines.beginPath();lines.arc(x,y,rr*(hover?17:major?12:9),0,TAU);lines.stroke()
  }
 }
 lines.restore()
}
function reflectMap(){
 viewState=null;atlasFly=null;sectorBox.hidden=true;sectorBox.replaceChildren();
 document.body.classList.remove('zoomed');hubMap.hidden=page>3;atlasActive='';
 toggleSky();if(page<4)seedSky();else{atlasData=[];atlasNodes.replaceChildren()}
 born=performance.now();skyshift=(skyshift+.23)%1.79;active=-1;
}
function compareAll(){
 let html='<h3>Где покупатель встречает бренд</h3><div class="triptych">';
 comparisons.forEach(([title],i)=>{
  let c=branches.map((b,k)=>[b.x,b.y,branchHit(k,i+1)]);
  html+='<button data-go="'+(i+1)+'"><svg viewBox="0 25 1600 850" aria-hidden="true">';
  for(let [a,b] of ties)html+='<path d="M'+c[a][0]+' '+c[a][1]+'L'+c[b][0]+' '+c[b][1]+'" stroke="#7394dd6b" stroke-width="4"/>';
  let prev=null;
  c.forEach(([x,y,on],k)=>{
   if(on&&prev)html+='<line x1="'+prev[0]+'" y1="'+prev[1]+'" x2="'+x+'" y2="'+y+'" stroke="#90c0ff" stroke-width="7"/>';
   for(let [n,u,v,key] of branches[k].twigs){
    let live=on&&shining(key,i+1);
    html+='<path d="M'+x+' '+y+' L'+u+' '+v+'" stroke="'+(live?'#a1c8ff':'#5677ae6e')+'" stroke-width="5"/><circle cx="'+u+'" cy="'+v+'" r="'+(live?12:6)+'" class="'+(live?'on':'off')+'"/>'
   }
   if(on)prev=[x,y];
   html+='<circle cx="'+x+'" cy="'+y+'" r="'+(on?21:8)+'" class="'+(on?'on':'off')+'"/>'
  });
  html+='</svg><h4>'+title+'</h4><p>'+['Карточки и отзывы','Сайт и программа лояльности','Блог, магазин и партнёры'][i]+'</p></button>'
 });
 pop(html+'</div>','wide')
}
