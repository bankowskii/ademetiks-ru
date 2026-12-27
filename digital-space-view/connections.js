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
 const max=mobile()?2:3;
 for(const key of ids){
  const pt=all.get(key);if(!pt||!pt.lit||seen.has(pt.hub))continue;
  if(out.length>=max)break;
  out.push(pt);seen.add(pt.hub)
 }
 return out
}
function nodeHash(){
 const base='#'+(page+1);
 if(pinned)return base+(focusBase?'/start/':'/connect/')+pinned+(page===6&&futureMonth!==6?'/'+futureMonth:'');
 return page===6?futureHash():page===0&&focusBase?'#1/plan':base
}
function bindBeam(pt){
 const b=pt.btn;
 // A newly enabled button can fire pointerenter under a stationary mouse
 // when the user turns a page. Show connections only on deliberate movement.
 b.onpointermove=e=>{
  if(e.pointerType==='touch'||beamKey===pt.key||pinned||dialog.open||viewState||!pt.lit)return;
  previewBeam(pt)
 };
 b.onpointerleave=()=>{if(!pinned&&beamKey===pt.key)clearBeam()};
 b.onfocus=()=>{if(!pinned&&b.matches(':focus-visible')&&pt.lit&&!viewState&&!dialog.open)previewBeam(pt)};
 b.onblur=()=>{if(!pinned&&beamKey===pt.key)clearBeam()}
}
function clearBeam(){
 if(!beamKey)return;
 beamKey='';beamSource=null;
 hubMap.classList.remove('tracing');
 $('.bridges')?.replaceChildren();
 for(const pt of atlasData){
  pt.btn.classList.remove('chosen-star','related-star','local-star');
  pt.path?.classList.remove('traced-ray')
 }
}
function releaseNode(updateHash=true,restore=false){
 if(!pinned&&!beamKey)return;
 const key=pinned,b=atlasData.find(item=>item.key===key)?.btn;
 if(key){
  b?.setAttribute('aria-pressed','false');
  if(restore)b?.focus({preventScroll:true});
  pinned='';panel.hidden=true;panel.replaceChildren();document.body.classList.remove('examining');
  if(updateHash)history.replaceState(null,'',nodeHash())
 }
 clearBeam()
}
function nameFor(pt){
 if(pt.tap)return pt.btn.querySelector('span').textContent;
 return groupNames[pt.hub]
}
function selectedPanel(item,links){
 const profile=page>0&&page<4;
 const context=profile?comparisons[page-1][0]:page===6?'Адеметикс · '+monthNames[futureMonth-1]+' 2027':focusBase?'План работ':(item.tap?sectors[item.hub].title:'Диджитал-маркетинг');
 const name=item.tap?toolsByKey[item.key].name:sectors[item.hub].title;
 const topic=profileTopic(item.hub);
 const action=page===0?(item.tap?'Об инструменте':'Все инструменты'):page===6?'План работ':(!item.tap&&topic||item.key==='apteka'||item.key==='tg'&&page===3?'Сравнить бренды':'Открыть пример');
 const jump=links.map(x=>'<button data-related="'+x.key+'">'+esc(nameFor(x))+'</button>').join('<i>·</i>');
 const tool='<button id="connection-action">'+action+icon('arr')+'</button>';
 panel.innerHTML='<div class="connection-title"><small>'+esc(context)+'</small><h2>'+esc(name)+'</h2></div><div class="connection-neighbors">'+jump+'</div><div class="connection-ops">'+tool+'<button id="reset-map">'+icon('x')+' К карте</button></div>';
 panel.classList.toggle('long-title',name.length>20);
 panel.hidden=false;
 $('#reset-map').onclick=()=>releaseNode(true,true);
 $('#connection-action').onclick=()=>{
  const {key,hub,tap}=item;
  releaseNode();
  visitStar(key,hub,tap)
 };
 for(const b of panel.querySelectorAll('[data-related]'))b.onclick=()=>pinNode(b.dataset.related,true);
 document.body.classList.add('examining')
}
function pinNode(key,moveFocus=false){
 if(key===pinned){releaseNode(true,true);return}
 const item=atlasData.find(t=>t.key===key);
 if(!item||!item.lit||viewState||!mapPage())return;
 if(page===6)stopReplay();
 if(beamKey!==key)releaseNode(false);
 pinned=key;item.btn.setAttribute('aria-pressed','true');
 const links=relatives(item);
 selectedPanel(item,links);
 previewBeam(item,links);
 history.replaceState(null,'',nodeHash());
 if(moveFocus)$('#connection-action').focus({preventScroll:true})
}
function refreshNode(){
 if(!pinned){clearBeam();return}
 const pt=atlasData.find(p=>p.key===pinned&&p.lit);
 if(!pt){releaseNode();return}
 clearBeam();pt.btn.setAttribute('aria-pressed','true');
 const dest=relatives(pt);
 selectedPanel(pt,dest);previewBeam(pt,dest)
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
 drawBridges(pt,targets)
}
document.addEventListener('pointerdown',e=>{
 if(pinned&&!dialog.open&&!e.target.closest('button,a,#connection,dialog'))releaseNode()
});

// Route temporary threads through free space. The permanent constellation
// and its labels never move. A small raster plus a visibility pass keeps
// the number of bends low, even when the viewport is tall.
function drawBridges(source,targets){
 const layer=$('.bridges');
 if(!layer||!targets.length)return;
 const small=mobile(),W=small?420:1600,H=starHeight;
 const top=small?92:69,bottom=H-(small?172:122);
 const frame=$('#nodes').getBoundingClientRect(),scale=frame.width/W;
 const point=t=>[t.x,parseFloat(t.btn.style.top)];
 const radius=small?2:4,cell=small?3:6;
 const cols=Math.floor(W/cell),rows=Math.floor(H/cell);
 const mask=new Uint8Array(W*H);
 function box(x0,y0,x1,y1){
  const l=Math.max(0,Math.floor(x0)),r=Math.min(W,Math.ceil(x1));
  for(let y=Math.max(0,Math.floor(y0));y<Math.min(H,Math.ceil(y1));y++)mask.fill(1,y*W+l,y*W+r)
 }
 function obstacle(el,pad){
  const r=el.getBoundingClientRect();if(!r.width||!r.height)return;
  const more=el.dataset.number?el.dataset.number.length*(small?9:14)+(small?4:8):0;
  box((r.left-frame.left)/scale-pad,(r.top-frame.top)/scale-pad,(r.right-frame.left)/scale+pad+more,(r.bottom-frame.top)/scale+pad)
 }
 const bright=[source,...targets];
 for(const item of atlasData){
  obstacle(item.btn.querySelector('span'),small?0:1.5);
  if(!bright.includes(item)){
   const [x,y]=point(item),r=item.tap?radius+1:small?8:13;
   box(x-r,y-r,x+r,y+r)
  }
 }
 if(!small){
  // Use the same clear area for the title and the pinned detail.
  box(508,H/2-180,1092,H/2+135);
  if(pinned)obstacle(panel,8)
 }
 function blocked(x,y){
  return x<9||x>W-9||y<top||y>bottom||mask[Math.round(y)*W+Math.round(x)]!==0
 }
 function straight(a,b){
  const dx=b[0]-a[0],dy=b[1]-a[1],steps=Math.ceil(Math.hypot(dx,dy)/(small?1:2));
  for(let i=1;i<steps;i++)if(blocked(a[0]+dx*i/steps,a[1]+dy*i/steps))return false;
  return true
 }
 const xy=i=>[i%cols*cell,Math.floor(i/cols)*cell];
 const available=new Uint8Array(cols*rows);
 for(let i=0;i<available.length;i++)available[i]=!blocked(i%cols*cell,Math.floor(i/cols)*cell);
 function nearest(p){
  let x=Math.round(p[0]/cell),y=Math.round(p[1]/cell),i=y*cols+x;
  if(available[i])return i;
  for(let d=1;d<6;d++)for(let v=-d;v<=d;v++)for(let u=-d;u<=d;u++){
   const j=i+u+cols*v;
   if(available[j]&&straight(p,xy(j)))return j
  }
  return -1
 }
 function route(a,b){
  if(straight(a,b))return [a,b];
  const start=nearest(a),end=nearest(b);
  if(start<0||end<0)return [];
  const previous=new Int32Array(available.length);previous.fill(-1);
  const queue=new Int32Array(available.length);
  queue[0]=start;previous[start]=start;
  const steps=[1,-1,cols,-cols,cols+1,cols-1,-cols+1,-cols-1];
  let head=0,tail=1;
  while(head<tail&&previous[end]<0){
   const u=queue[head++];
   for(const step of steps){
    const v=u+step;
    if(previous[v]===-1&&available[v]){
     previous[v]=u;queue[tail++]=v
    }
   }
  }
  if(previous[end]<0)return [];
  let route=[b];
  for(let v=end;v!==start;v=previous[v])route.push(xy(v));
  route.push(xy(start),a);
  let simplified=[a];
  for(let i=route.length-1;i>0;){
   let j=0;
   while(j<i-1&&!straight(route[i],route[j]))j++;
   simplified.push(route[j]);i=j
  }
  return simplified
 }
 function softened(pts){
  let d='M'+pts[0].join(' ');
  for(let j=1;j<pts.length-1;j++){
   const v=pts[j];
   const offset=(to)=>{
    const dx=to[0]-v[0],dy=to[1]-v[1],w=Math.min(.38,(small?5:12)/(Math.hypot(dx,dy)||1));
    return [v[0]+w*dx,v[1]+w*dy].map(n=>n.toFixed(1)).join(' ')
   };
   d+=' L'+offset(pts[j-1])+' Q'+v.join(' ')+' '+offset(pts[j+1])
  }
  return d+' L'+pts.at(-1).join(' ')
 }
 const paths=[];
 for(const [j,target] of targets.entries()){
  const vs=route(point(source),point(target));
  if(vs.length<2)continue;
  const path='<path class="bridge" pathLength="1" data-dest="'+target.key+'" style="--j:'+j+'" d="'+softened(vs)+'"/>';
  paths.push(path)
 }
 layer.innerHTML=paths.join('')
}
