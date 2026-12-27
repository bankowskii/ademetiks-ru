'use strict';
// A column is one brand or the June plan. A row is one platform, regardless
// of how many accounts the brand and its founder have there.
const compareCols=[
 [1,'Адеметикс','Сейчас'],[6,'План на июнь','План на июнь'],
 [2,'Гепарамакс Форте','Гепара&shy;макс Форте'],[3,'Наталья Зубарева','Зубарева']
];
const platformRows={
 social:[
  ['Telegram',null,'@tg','gtg','dtglab:Бренд|dtg:Автор'],
  ['ВКонтакте',null,'@vk',null,'vk:Бренд'],
  ['Дзен',null,'@zen',null,null],
  ['Одноклассники',null,'@ok',null,null],
  ['YouTube',null,null,null,'video:Бренд'],
  ['Instagram',null,null,null,'dinsta:Автор'],
  ['MAX',null,null,null,'dmax:Автор'],
  ['TikTok',null,null,null,null]
 ],
 sales:[
  ['Ozon','oz','@ozon','gozon','doz'],
  ['Wildberries','wb','@wild','gwb','dwb'],
  ['Яндекс Маркет','ya','@yaMarket','gya','dya'],
  ['Мегамаркет',null,null,'gmega','dmega'],
  ['Свой магазин',null,null,null,'dr'],
  ['Ютека',null,null,'ut','dut'],
  ['Аптека.ру',null,null,'gap','dap'],
  ['Здравсити',null,null,'gz',null],
  ['Будь Здоров!',null,null,'gb',null],
  ['Мегаптека',null,null,'gm',null],
  ['Максавит',null,null,'gshop',null],
  ['Планета Здоровья',null,null,'gp',null]
 ]
};
const topicNames={social:'Соцсети',sales:'Витрины',overview:'Все направления'};
const platformCount=(topic,col)=>platformRows[topic].filter(row=>!!row[col+1]).length;
const byProfile=(topic,i)=>platformCount(topic,[0,2,3][i]);
const profileLabels={
 2:[0,2,3].map(col=>platformRows.social.filter(row=>row[col+1]).map(row=>row[0]).join(', ')),
 6:['Ozon, WB, Яндекс Маркет','4 маркетплейса и 7 аптек','Магазин, 4 маркетплейса и 2 аптеки']
};
function profileTopic(i){return i===2?'social':i===6?'sales':''}
function rowMetric(i,profile){
 const topic=profileTopic(i);
 if(!topic)return '';
 const count=byProfile(topic,profile);
 const forms=topic==='social'?['Соцсети','соцсеть','соцсети','соцсетей']:['Витрины','витрина','витрины','витрин'];
 const label=forms[!count?0:count===1?1:count<5?2:3];
 return '<b class="channel-count">'+(count||'–')+'</b>'+label+icon('arr')
}
const matrixText={
 0:['wy:Маркет','@mseo','ut:Ютека',null],
 1:[null,null,null,'choice:Telegram'],
 2:['#social','#social','#social','#social'],
 3:[null,null,null,null],
 4:[null,'@landing','gep:geparamax.com','dr:Магазин'],
 5:[null,'@articles',null,'blog:Блог|podcast:Подкаст'],
 6:['#sales','#sales','#sales','#sales'],
 7:[null,'@infl',null,'partner:Партнёры'],
 8:[null,null,null,null],
 9:[null,'@sales',null,'partner:Промокоды'],
 10:['wh:WB|yf:Маркет','@orm','ut:Ютека','ratings:Яндекс'],
 11:[null,null,'gloy:Купоны','dmail:Рассылка|discount:Скидки']
};
const plannedNames={mseo:'SEO карточек',landing:'Сайт бренда',articles:'Дзен и видео',infl:'3 волны',sales:'Заказы',orm:'ORM и SERM'};
const noMark='<span class="no-channel" aria-label="Нет примера">–</span>';
function matchedCell(value,topic,col,label){
 if(!value)return noMark;
 if(value.startsWith('#')){
  const tab=value.slice(1),n=platformCount(tab,col);
  if(!n)return noMark;
  return '<button class="platform-jump" data-tab="'+tab+'" aria-label="'+label+', '+compareCols[col][1]+', '+n+'"><b>'+n+'</b>'+icon('arr')+'</button>'
 }
 if(value.startsWith('@')){
  const key=value.slice(1),tool=toolsByKey[key];
  const desc=topic==='overview'?'<span>'+plannedNames[key]+'</span>':mark;
  return '<button class="to-work" data-plan-key="'+key+'" title="'+esc(tool.name)+'" aria-label="План на июнь, '+label+'">'+desc+'</button>'
 }
 const links=value.split('|');
 return links.map(v=>{
  const [id,caption]=v.split(':'),url=refs[id];
  if(!url)throw Error('Проверьте ссылку '+id);
  const title=compareCols[col][1]+', '+label+(caption?', '+caption:'');
  let content=caption?'<span>'+esc(caption)+'</span>':mark;
  const compact={'geparamax.com':'Сайт','Промокоды':'Коды','Партнёры':'Партнёр','Рассылка':'Письма'};
  if(topic==='overview'&&compact[caption])content='<span class="desktop-name">'+esc(caption)+'</span><span class="compact-name">'+compact[caption]+'</span>';
  if(topic==='social'&&caption&&v===links[0])content=mark+content;
  return '<a class="example-link" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer" title="'+esc(title)+'" aria-label="'+esc(title)+'">'+content+'</a>'
 }).join('<i aria-hidden="true">·</i>')
}
function compareAll(topic='social'){
 if(!Object.hasOwn(topicNames,topic))topic='social';
 const overview=topic==='overview';
 const rows=overview?layoutOrder.map(k=>[shortNames[k],...matrixText[k]]):platformRows[topic];
 const volume=compareCols.map(([dest],c)=>overview?branchCount(dest===6?0:dest):platformCount(topic,c));
 const buttons=Object.entries(topicNames).map(([id,title])=>'<button data-tab="'+id+'" aria-pressed="'+(topic===id)+'"><span class="desktop-name">'+title+'</span><span class="compact-name">'+({social:'Соцсети',sales:'Витрины',overview:'Направления'}[id])+'</span></button>').join('');
 const cols=compareCols.map(([dest,cap,compact],c)=>'<th scope="col"><button data-go="'+dest+'"><span class="desktop-name">'+cap+'</span><span class="compact-name">'+compact+'</span><strong>'+ (volume[c]||'–') +'</strong></button></th>').join('');
 const body=rows.map(([name,...cells],i)=>{
  let cap=esc(name);
  if(name==='Одноклассники')cap='Одно&shy;классники';
  if(overview&&profileTopic(layoutOrder[i]))cap='<button data-tab="'+profileTopic(layoutOrder[i])+'">'+cap+icon('arr')+'</button>';
  return '<tr><th scope="row">'+cap+'</th>'+cells.map((v,c)=>'<td><div>'+matchedCell(v,topic,c,name)+'</div></td>').join('')+'</tr>'
 }).join('');
 const measure=overview?'Направления':'Площадки';
 const html='<h3>«Адеметикс» и другие бренды</h3><div class="view-tabs" aria-label="Что сравнить">'+buttons+'</div><div class="platform-grid" data-view="'+topic+'"><table><thead><tr><th scope="col">'+measure+'</th>'+cols+'</tr></thead><tbody>'+body+'</tbody></table></div>';
 pop(html,'wide compare-sheet')
}
document.addEventListener('click',e=>{
 const action=e.target.closest('button');
 if(!action)return;
 if(action.dataset.tab){
  compareAll(action.dataset.tab);
  const picked=$('.view-tabs [aria-pressed="true"]');
  picked?.focus({preventScroll:true})
 }
 if(action.dataset.planKey){
  const key=action.dataset.planKey;
  show(0);openBranch('plan',key)
 }
});
