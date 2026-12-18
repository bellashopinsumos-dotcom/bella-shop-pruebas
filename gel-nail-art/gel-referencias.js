(async()=>{
'use strict';
const grid=document.querySelector('#bs-media'), page=grid.dataset.page, B=window.BellaCatalog;
const painting=page.endsWith('painting-gel.html');
const saturation=page.endsWith("gel-saturacion.html");
const base=saturation?[["Gel de Saturación Cloe",["saturado-cloe.png"],25000,[["203","PG0203"],["204","PG0204"],["205","PG0205"],["206","PG0206"],["207","PG0207"],["208","PG0208"],["209","PG0209"],["210","PG0210"],["211","PG0211"],["212","PG0212"]]],["Gel de Saturación Mara",["saturado-mara.png"],19500,[["GP16","7709600798265"],["GP05","7709600798159"],["GP04","7709600798104"]]],["Gel de Saturación Queenight",["saturado-queen.png"],15000,[["Rose Gold","010304083"],["Champagne Gold","010304088"],["Gold","010304082"],["Silver","010304081"]]],["Gel de Saturación Latin",["IMG_1423.PNG","IMG_1424.PNG"],28900,[["46B","7702786003673"],["54B","7707571989132"],["557","7702786003543"],["34B","7707571983642"],["48B","7707571986940"],["7064B","7497571981020"],["7067B","7702786008555"],["70B / 070","7702786002591"],["058","PAINTING GEL N058 LATIN NAILS"],["543","7702786003536"],["N904","7702786011012"]]]]:([[["Painting Gel Cloe",["IMG_1344.PNG","IMG_1345.PNG","IMG_1346.PNG","IMG_1347.PNG","IMG_1348.PNG"],18500,[["PG151","PG0151"],["PG152","PG0152"],["PG153","PG0153"],["PG154","PG0154"],["PG155","PG0155"],["PG156","PG0156"],["PG157","PG0157"],["PG158","PG0158"],["PG159","PG0159"],["PG160","PG0160"],["PG161","PG0161"],["PG162","PG0162"],["PG163","PG0163"],["PG164","PG0164"],["PG165","PG0165"],["PG166","PG0166"],["PG167","PG0167"],["PG168","PG0168"],["PG169","PG0169"],["PG170","PG0170"],["PG171","PG0171"],["PG172","PG0172"]]],["Painting Gel Latin Nails",["IMG_1393.PNG","IMG_1394.PNG"],22500,[["NEGRO","7707571985783"],["BLANCO","7707571980221"],["013","7707571981617"],["014","7707571982263"],["032","PAINTING GEL 032 LATIN NAILS"],["M396","7702786003550"],["N474","7702786011869"],["N881","7702786011029"],["N008","7702786011975"],["N136","7702786011906"],["N414","7702786011845"]]],["Painting Gel Muna",["painting-muna.png"],13000,[["ESTRELLA FUGAZ","PTG935-ESTRELLA FUGAZ"],["LUNA LLENA","MUNAPTG935"],["NOCHE OSCURA","MUNAPTG935-NOCHE OSCURA"],["AMANECER LILA","PTG935-AMANECER LILA"],["BOSQUE DE HADAS","PTG935- BOSQUE DE HADAS"],["SOL DE PRIMAVERA","PTG935- SOL DE PRIMAVERA"],["MANDARINA SOLAR","PTG935-MANDARINA SOLAR"]]],["Muna · Colección Cósmica x9",["IMG_1395.PNG","IMG_1396.PNG"],35000,[["Ref. 6","MUNACOSX9-6",0],["Ref. 2","MUNACOSX9-2",1]]],["Painting Gel CANM",["painting-canm.png"],null,[["BRILLO DEL SOL","7709544892937"],["FLAN DE FRESAS","CM483"],["SELVA NEGRA","7709544892586"],["SEÑORITA","7709544893019"],["ALGODON DE LA INDIA","CM265"],["CREMA DE LECHE","CM379"],["LEYENDA DE ORO","7709544892593"]]],["Painting Gel Mara",["paintinf-blancomara.png"],20000,[["Blanco","MGP002"]]],["Paleta Painting Gel ILU",["painting-ilu.png"],35000,[["Paleta","DN4749"]]]],[["Gel Metalizado Cloe",["metalizado-cloe.png"],25000,[["Mirror Gold","PGM01"],["Mirror Silver","PGM02"]]],["Gel Metalizado ILU",["metalizado-ilu.png"],13000,[["Silver","IU112"],["Rose Gold","IU112"]]]]])[painting?0:1];
const money=n=>'$'+Number(n).toLocaleString('es-CO');
const make=(parent,tag,cls,label)=>{
 const el=document.createElement(tag);el.className=cls;if(label!=null)el.textContent=label;
 if(tag==='button')el.type='button';parent.append(el);return el;
};
const [stockData,mediaData]=await Promise.allSettled([B.inventory(),B.rows(page)]);
grid.replaceChildren();
if(stockData.status==='rejected'){make(grid,'p','gel-alert','No se pudo consultar el inventario. Recarga la página.');return}
if(mediaData.status==='rejected')make(grid,'p','gel-alert','Algunas fotos y productos no se pudieron cargar. Recarga la página.');
const inv=stockData.value, rows=mediaData.value||[],hidden=c=>window.BellaProductVisibility?.isHidden(c);
const groups=base.map(([name,images,price,items])=>({name,images:images.map(i=>'imagenes/'+i),options:items.filter(([,code])=>!hidden(code)).map(([label,code,slide])=>({label,code,slide,price,key:name+' - '+(saturation?code:painting?label:code+':'+label)}))}));
const sets=new Map();
for(const r of rows){
 if(!r.image_path)continue;
 const image=B.media(r.image_path), f=r.filter_values||{};
 if(r.original_image){
  const original=B.originalURL(r.original_image);
  for(const g of groups)g.images=g.images.map(path=>original&&B.originalURL(new URL(path,location.href).href)===original?image:path);
  continue;
 }
 const id=f.multi_group||r.id;
 if(!sets.has(id))sets.set(id,{name:f.multi_name||r.title,images:[],options:[]});
 const g=sets.get(id),slide=g.images.push(image)-1;
 const label=[f.multi_tone||r.variant,f.multi_size].filter(Boolean).join(' · ')||(r.reference&&r.reference!=='GENERAL'?r.reference:'Única presentación');
 g.options.push({label,slide,code:r.code,mediaId:r.id,key:'BS:'+r.category+':'+r.code+':'+(r.variant||''),price:r.id==='fc192a42-bbdf-4d92-a999-71ce1b336f20'?14000:null});
}
groups.push(...sets.values());
const cartKey='bellaShopCarrito', read=()=>JSON.parse(localStorage.getItem(cartKey)||'[]');
const refresh=[],toast=document.getElementById('toast');let timer;
function notify(t){toast.textContent=t;toast.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>toast.classList.remove('show'),2300)}
const query=new URLSearchParams(location.search).get('bsq');
for(const g of groups)for(const o of g.options){
 const p=inv[o.code];o.stock=Math.max(0,Math.floor(Number(p?.disponible)||0));o.price=Number(o.price??p?.precio_venta);
 o.reason=!p?'Sin código confirmado':!o.stock?'Agotado':!(o.price>0)?'Precio pendiente':'';
}
const available=g=>g.options.some(o=>!o.reason);
for(const g of groups.filter(g=>g.options.length).sort((a,b)=>Number(available(b))-Number(available(a)))){
 const card=make(grid,'article','gel-card');
 const visual=make(card,'div','gel-visual'),zoom=make(visual,'button','gel-zoom'),photo=make(zoom,'img','');
 photo.alt=g.name;zoom.setAttribute('aria-label','Ampliar '+g.name);
 let idx=0;function display(i){idx=(i+g.images.length)%g.images.length;photo.src=g.images[idx];counter.textContent=(idx+1)+' / '+g.images.length}
 const counter=make(visual,'span','gel-count');counter.hidden=g.images.length===1;
 if(!counter.hidden){
 for(const d of [-1,1]){const arrow=make(visual,'button','gel-arrow '+(d<0?'back':'next'),d<0?'‹':'›');arrow.setAttribute('aria-label',d<0?'Foto anterior':'Foto siguiente');arrow.onclick=()=>browse(d)}
 let start;zoom.ontouchstart=e=>start=e.touches[0].clientX;zoom.ontouchend=e=>{const dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>40){e.preventDefault();browse(dx<0?1:-1)}};
 }
 display(0);
 zoom.onclick=()=>{const dialog=make(document.body,'dialog','gel-dialog'),close=make(dialog,'button','gel-close','Cerrar ×'),img=make(dialog,'img','');img.src=photo.src;img.alt=g.name;close.onclick=()=>dialog.close();dialog.onclose=()=>dialog.remove();dialog.showModal()};
 const body=make(card,'div','gel-body');make(body,'h2','gel-title',g.name);
 const choices=make(body,'div','gel-choices');choices.setAttribute('role','group');choices.setAttribute('aria-label','Referencias de '+g.name);
 const foot=make(body,'div','gel-foot'),status=make(foot,'p','gel-status');status.setAttribute('aria-live','polite');
 const line=make(foot,'div','gel-line'),price=make(line,'strong','gel-price'),step=make(line,'div','gel-step'),minus=make(step,'button','','−'),count=make(step,'span',''),plus=make(step,'button','','+');
 minus.setAttribute('aria-label','Restar unidad');plus.setAttribute('aria-label','Sumar unidad');
 const buy=make(foot,'button','gel-buy');
 let current=null,q=1;
 function browse(d){
  display(idx+d);
  const option=g.options.find(o=>o.slide===idx);
  if(!option)return;
  if(!option.reason){option.btn.click();return}
  current?.btn.setAttribute('aria-pressed','false');current=null;q=1;update();
  status.textContent=option.label+' · '+option.reason;
 }
 function remaining(o,cart){return Math.max(0,o.stock-cart.filter(x=>x.clave===o.key||x.key===o.key||(x.codigo===o.code&&o.code!=='GENERAL')).reduce((n,x)=>n+Number(x.cantidad||0),0))}
 function update(){
 const o=current;let n=0;try{if(o)n=remaining(o,read())}catch{}
 q=Math.max(1,Math.min(q,n));count.textContent=q;
 step.hidden=!o;minus.disabled=q<=1;plus.disabled=q>=n;buy.disabled=!o||!n;
 const first=o||g.options.find(x=>x.slide===idx)||g.options[0];price.textContent=first.price>0?money(first.price)+' c/u':'';
 status.textContent=o?o.label+' · '+(n?n+' disponibles':'Máximo en tu pedido'):first.reason?first.label+' · '+first.reason:'Sin referencias disponibles';
 buy.textContent=o?'Agregar al pedido · '+money(q*o.price):'No disponible';
 }
 for(const o of g.options){
 const btn=make(choices,'button','gel-pill',o.label+(o.reason?' ×':''));o.btn=btn;btn.disabled=!!o.reason;
 btn.setAttribute('aria-pressed','false');btn.setAttribute('aria-label',o.label+(o.reason?' · '+o.reason:''));btn.title=o.reason||o.label;
 btn.onclick=()=>{current?.btn.setAttribute('aria-pressed','false');current=o;q=1;btn.setAttribute('aria-pressed','true');if(o.slide!=null)display(o.slide);update()};
 }
 if(g.options.some(o=>o.reason==='Sin código confirmado'))make(choices,'small','gel-note',g.options.filter(o=>o.reason==='Sin código confirmado').map(o=>o.label).join(', ')+' · Sin código confirmado');
 minus.onclick=()=>{q--;update()};plus.onclick=()=>{q++;update()};
 buy.onclick=()=>{
 const o=current;if(!o||o.reason)return;
 try{
 const cart=read();if(q>remaining(o,cart)){update();return}
 const item=cart.find(x=>x.clave===o.key||x.key===o.key);
 if(item){item.cantidad=Number(item.cantidad)+q;item.precio=o.price}
 else cart.push({clave:o.key,key:o.key,nombre:g.name+(o.label==='Única presentación'?'':' · '+o.label),referencia:o.label,codigo:o.code,mediaId:o.mediaId,precio:o.price,cantidad:q,imagen:new URL(g.images[o.slide??idx],location.href).href});
 localStorage.setItem(cartKey,JSON.stringify(cart));q=1;refresh.forEach(fn=>fn());notify('Producto agregado a tu pedido');
 }catch{notify('No se pudo guardar el pedido')}
 };
 refresh.push(update);const selected=g.options.find(o=>!o.reason&&o.code===query)||g.options.find(o=>!o.reason);
 if(selected)selected.btn.click();else update();
 if(query&&g.options.some(o=>o.code===query))requestAnimationFrame(()=>card.scrollIntoView({block:'center'}));
}
for(const event of ['storage','pageshow'])window.addEventListener(event,()=>refresh.forEach(fn=>fn()));
})().catch(e=>{console.error(e);document.getElementById('bs-media').textContent='No se pudo cargar el catálogo. Recarga la página.'});