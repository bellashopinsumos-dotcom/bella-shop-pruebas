(async()=>{'use strict';const B=window.BellaCatalog;if(!B)return;const {root,rows,inventory,el,money,media,originalURL}=B;let page=decodeURIComponent(location.pathname.slice(root.pathname.length));if(page.endsWith("/"))page+="index.html";page=Object.keys(B.categoryPages||{}).find(k=>B.categoryPages[k]===page)||page;if(!B.categories.includes(page)&&page!=='catalogo-nuevo.html')return;const nativeGrid=page!=='catalogo-nuevo.html'?document.querySelector('[data-bs-native-grid=queen]'):null;const categoryEmpty=document.querySelector('[data-bs-category-empty]');let list;try{list=await rows(page==='catalogo-nuevo.html'?null:page)}catch(e){if(categoryEmpty)categoryEmpty.textContent='No pudimos cargar los productos. Actualiza la página para volver a intentar.';console.warn('BellaShop: se conserva el catálogo original',e);return}if(categoryEmpty)categoryEmpty.textContent='Aún no hay productos publicados en esta categoría.';if(window.BellaSections?.ready){await window.BellaSections.ready;list=list.filter(r=>!window.BellaSections.isBlocked(r.category));if(window.BellaSections.isBlocked(page))return;}const isElectrical=r=>r.category==='electricos/electricos.html'||page==='electricos/electricos.html';const independentColor=r=>!!r.filter_values?.shared_colors&&(r.filter_values?.multi_layout==='separate'||(r.category==='herramientas/index.html'&&!r.filter_values?.multi_group));const isIndependentTool=r=>r.category==='herramientas/index.html'&&independentColor(r);let stockPolicyInventory=null;if(list.some(r=>isElectrical(r)||isIndependentTool(r))){try{stockPolicyInventory=await inventory()}catch(e){stockPolicyInventory={};console.warn('BellaShop: inventario eléctrico no verificado',e)}list=list.filter(r=>!(isElectrical(r)||isIndependentTool(r))||Number(stockPolicyInventory[r.code]?.disponible)>0);}
// Group names are independent of reference IDs and stock.
try{const states=await B.visibilityLoad();list=list.map(row=>{const group=B.mediaGroupKey(row);if(!group)return row;const edit=states.get(JSON.stringify(['catalog-meta',group]));if(!edit)return row;const f=row.filter_values||{};return {...row,title:edit.title||row.title,filter_values:{...f,...B.metadataFilters(edit),multi_name:edit.title||f.multi_name}}})}catch(e){console.warn('Nombres comerciales de grupos no disponibles',e)}
if(!list.length){for(const img of document.querySelectorAll('img[data-bs-seeded-photo][data-bs-original-image]')){img.src=img.dataset.bsOriginalImage;delete img.dataset.bsSeededPhoto}if(page==='catalogo-nuevo.html'){const n=el('p','bs-media-section','Todavía no hay nuevos productos publicados desde el administrador.');document.querySelector('footer')?.before(n)}return;}
const link=el('link');link.rel='stylesheet';link.href=new URL('catalogo-media.css?v=formato-4x3-1',root);document.head.append(link);const viewStyle=el('style');viewStyle.textContent=".bs-mobile-viewer{position:fixed;inset:0;margin:auto!important;padding:0!important;width:min(94vw,860px);max-width:94vw;max-height:94vh;max-height:94dvh;border:1px solid #f0d8e1;border-radius:22px;overflow:hidden;background:#fffdfd;color:#392b30;box-shadow:0 20px 80px #301c2b44}.bs-mobile-viewer[open]{display:flex;flex-direction:column}.bs-mobile-viewer::backdrop{background:#31222899;backdrop-filter:blur(4px)}.bs-mobile-viewer .bs-dialog-bar{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:0;padding:16px 20px}.bs-view-title{min-width:0}.bs-view-title small{display:block;font-size:10px;letter-spacing:1.5px;color:#ad7c8d;font-weight:800;margin-bottom:4px}.bs-view-title strong{font:500 21px/1.15 Georgia,serif;overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.bs-mobile-viewer .bs-zoom-area{position:relative;margin:0 12px;height:min(59vh,560px);height:min(59dvh,560px);max-height:none;overflow:hidden;border-radius:14px;background:#fdf0f5;touch-action:none;overscroll-behavior:contain;flex:none}.bs-mobile-viewer .bs-zoom-area img{position:absolute;left:50%;top:50%;max-width:none;max-height:none;transform-origin:center;object-fit:contain;pointer-events:none;user-select:none}.bs-view-foot{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px 14px;flex-wrap:wrap}.bs-view-foot small{font-size:11px;color:#96717f}.bs-view-controls{display:flex;align-items:center;gap:3px;background:white;border:1px solid #f0d8e1;border-radius:99px;padding:3px;margin-left:auto}.bs-view-control{border:0;border-radius:50%;width:36px;height:36px;background:#fff7fa;color:#a14e6d;cursor:pointer;font-size:22px;font-weight:600;display:grid;place-items:center;flex:none}.bs-view-control:disabled{opacity:.35;cursor:default}.bs-view-control:focus-visible{outline:2px solid #d94a79;outline-offset:2px}.bs-view-controls span{font-size:12px;font-weight:700;min-width:44px;text-align:center}.bs-photo:after,.bs-chart-photo:after{content:'+';position:absolute;bottom:10px;right:10px;width:32px;height:32px;border-radius:50%;background:#fffefa;color:#b75b7c;font:600 22px/32px system-ui;box-shadow:0 2px 8px #58324212}.bs-chart-photo{position:relative}@media(max-width:600px){.bs-mobile-viewer .bs-dialog-bar{padding:12px 14px}.bs-view-title strong{font-size:18px}.bs-mobile-viewer .bs-zoom-area{height:55dvh}.bs-mobile-viewer{border-radius:18px}}@media(max-height:500px) and (orientation:landscape){.bs-mobile-viewer .bs-zoom-area{height:43dvh}}";viewStyle.textContent+=".bs-media-section .bs-media-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}.bs-media-section .bs-media-card{border-radius:24px;border-color:#f0d8e1;box-shadow:0 12px 30px #602a3d14}.bs-media-section .bs-photo{background:#FCDCE5}.bs-media-section .bs-info{padding:19px;display:flex;flex-direction:column;gap:8px}.bs-media-section .bs-name{font:500 23px/1.2 Georgia,serif;overflow-wrap:anywhere;text-transform:uppercase}.bs-media-section .bs-price{color:#d94a79;font-size:21px;font-weight:900}.bs-media-section .bs-stock{color:#2b8252;font-weight:700}.bs-media-section .bs-unavailable{color:#b84260;background:#fff1f4;border-radius:10px;padding:10px;text-align:center}.bs-media-section .bs-action{display:grid;grid-template-columns:auto minmax(0,1fr);gap:8px;align-items:stretch;margin-top:auto}.bs-media-section .bs-action .bs-button{background:#de5b86;border-radius:14px;min-height:44px;font-size:11px;font-weight:900}.bs-qty{display:flex;align-items:center;justify-content:center;border:1px solid #edced8;border-radius:14px;background:#fff7fa;min-width:0;overflow:hidden}.bs-qty button{width:32px;height:42px;border:0;background:none;color:#d94a79;font-weight:900;font-size:19px;cursor:pointer}.bs-qty button:disabled{opacity:.4}.bs-media-section .bs-qty input{width:36px;border:0;background:none;padding:4px;text-align:center;font-weight:800;appearance:textfield;min-width:0}.bs-qty input::-webkit-inner-spin-button,.bs-qty input::-webkit-outer-spin-button{appearance:none;margin:0}.bs-total{font-size:13px;color:#5f4851;font-weight:750}.bs-total strong{color:#d94a79}@media(max-width:950px){.bs-media-section .bs-media-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:600px){.bs-media-section{padding:0 14px}.bs-media-section .bs-media-grid{gap:12px}.bs-media-section .bs-info{padding:12px}.bs-media-section .bs-name{font-size:19px}.bs-media-section .bs-price{font-size:18px}.bs-media-section .bs-action{grid-template-columns:1fr}.bs-media-section .bs-ref{overflow-wrap:anywhere}.bs-media-section .bs-chart-card .bs-info{padding:14px}.bs-media-section .bs-action .bs-button{width:100%}.bs-media-section .bs-stock{font-size:12px}}@media(max-width:340px){.bs-media-section .bs-media-grid{grid-template-columns:1fr}}";document.head.append(viewStyle);
const replacements=new Map(list.filter(x=>x.original_image).map(x=>[originalURL(x.original_image),x]).filter(x=>x[0]));
let observer;
function replaceImages(){
 for(const img of document.images){
  if(img.closest('.bs-media-section,.bs-dialog,[data-bs-media-id]')||img.dataset.bsMedia)continue;
  const original=img.dataset.bsOriginalImage||img.getAttribute('src')||'';
  const row=replacements.get(originalURL(original?new URL(original,location.href).href:''));
  // A seeded photo is the verified last publication: keep it on transport errors
  // and replace it or restore the legacy photo only from a successful catalog response.
  if(!row){if(img.dataset.bsSeededPhoto&&img.dataset.bsOriginalImage){img.src=img.dataset.bsOriginalImage;delete img.dataset.bsSeededPhoto;}continue}
  const prev=img.getAttribute('src'),next=media(row.image_path);img.dataset.bsMedia=row.id;img.removeAttribute('srcset');const prevError=img.getAttribute('onerror');img.removeAttribute('onerror');
  if(img.src!==next)img.src=next;
  img.classList.add('bs-old-photo');const wrap=img.closest('.producto-imagen-wrap,.producto-img,.product-image,.visual')||img;
  if(row.pastel){wrap.classList.add('bs-pastel');if(wrap!==img)img.style.background='transparent'}
  if(prev&&new URL(prev,location.href).href!==next)img.addEventListener('error',()=>{img.src=prev;img.classList.remove('bs-old-photo','bs-pastel');wrap.classList.remove('bs-pastel');if(prevError)img.setAttribute('onerror',prevError)},{once:true});
 }
}
if((replacements.size||document.querySelector('[data-bs-seeded-photo]'))&&page!=='catalogo-nuevo.html'){replaceImages();let scheduled=false;observer=new MutationObserver(()=>{if(scheduled)return;scheduled=true;requestAnimationFrame(()=>{scheduled=false;replaceImages()})});observer.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['src']});}

const separateToolColor=independentColor;const isAmelowSpa=r=>r.category==='spa.html'&&(r.filter_values?.multi_group==='3f3da04e-b97a-43a4-ac45-8aa0280b12c7'||/MANTEQUILLA.*AMEL+OW/i.test(r.filter_values?.multi_name||r.title||''));const displayName=r=>isAmelowSpa(r)?'MANTEQUILLA CORPORAL AMELOW 150 ml'+(r.filter_values?.multi_tone?' · '+r.filter_values.multi_tone:''):B.displayName?B.displayName(r):r.title+(r.variant?' · '+r.variant:'');
const optionRow=r=>r.filter_values?.multi_layout==='options';try{const states=await B.visibilityLoad();list=list.filter(r=>!optionRow(r)||(!states.get(B.rowKey(r))?.disabled&&!states.get(B.mediaGroupKey(r))?.disabled&&!states.get(B.inventoryKey(r.code))?.disabled&&!window.BellaProductVisibility?.isHidden(r.code)));}catch(e){console.warn('Visibilidad de opciones',e)}if(page!=='catalogo-nuevo.html'&&typeof window.BellaCatalogIntegrateOptions==='function'){try{const opts=list.filter(optionRow),remaining=await window.BellaCatalogIntegrateOptions(opts,B),keep=new Set(remaining.map(r=>r.id));list=list.filter(r=>!optionRow(r)||keep.has(r.id))}catch(e){console.warn('Integración de opciones',e)}}const sharedRows=list.filter(r=>r.filter_values?.shared_colors&&!optionRow(r)&&!separateToolColor(r));if(sharedRows.length){let sharedInv={};try{sharedInv=await inventory()}catch{}const codes=new Set(sharedRows.filter(r=>r.filter_values?.multi_layout==='card').map(r=>r.category+'|'+r.code));list=list.filter(r=>separateToolColor(r)||(r.filter_values?.shared_colors?(nativeGrid||((page.startsWith("preparadores/")||page==="spa.html")&&r.filter_values.multi_group)||Number(sharedInv[r.code]?.disponible)>0):!codes.has(r.category+'|'+r.code)));if(page!=='catalogo-nuevo.html'&&typeof window.BellaCatalogIntegrateColors==='function'){const items=list.filter(r=>r.filter_values?.shared_colors&&!optionRow(r)&&!separateToolColor(r));try{const remaining=await window.BellaCatalogIntegrateColors(items,B);const keep=new Set(remaining.map(r=>r.id));list=list.filter(r=>optionRow(r)||separateToolColor(r)||!r.filter_values?.shared_colors||keep.has(r.id))}catch(e){console.warn('Integración de colores',e)}}}
const chartRows=list.filter(x=>!separateToolColor(x)&&!x.original_image&&x.filter_values?.multi_group&&(['card','carousel','options'].includes(x.filter_values.multi_layout)||page==='catalogo-nuevo.html'||page!=='polygel/polygel.html'));const chartIds=new Set(chartRows.map(r=>r.id));let added=list.filter(x=>!x.original_image&&!chartIds.has(x.id));if(page!=='catalogo-nuevo.html'&&typeof window.BellaCatalogIntegrate==='function'){try{const nativeIndependent=['herramientas/index.html','electricos/electricos.html','tips y press on/index.html'].includes(page),editedNative=nativeIndependent||['pinceles/index.html','masglo-bases.html','masglo-brillos.html'].includes(page),native=added.filter(r=>nativeIndependent||(!independentColor(r)&&(editedNative||!r.filter_values?.display_edited))),separate=added.filter(r=>!native.includes(r));added=[...await window.BellaCatalogIntegrate(native.sort((a,b)=>Number(independentColor(a))-Number(independentColor(b))),B),...separate]}catch(e){console.warn('Integración nativa',e);added=added.filter(r=>!Array.from(document.querySelectorAll('[data-bs-media-id]')).some(t=>t.dataset.bsMediaId===r.id))}}if(!added.length&&!chartRows.length)return;let inv;try{inv=await inventory()}catch(e){inv={};console.warn(e)}
const section=el('section','bs-media-section');section.id='bs-media';section.append(el('h2','','Nuevos productos'));const grid=nativeGrid||el('div','bs-media-grid');
if(nativeGrid){
 await window.BellaCatalogNativeReady;
 const style=el('style');style.textContent='.bs-native-photo{width:100%;height:100%;border:0;background:transparent;cursor:zoom-in;display:block;padding:0}.bs-native-photo img{object-fit:contain!important}.bs-native-card h3{overflow-wrap:anywhere}.bs-native-card .badge{pointer-events:none}.bs-native-chart{grid-column:auto;display:flex;min-width:0;padding:13px;border-radius:23px}.bs-native-chart .bs-info{padding:17px 5px 7px}.bs-native-chart .bs-chart-photo{border-radius:17px}.bs-native-chart .bs-action{flex-wrap:wrap}.bs-native-chart .bs-button{flex:1;min-width:110px}.bs-native-chart .bs-chart-options{max-height:180px}';document.head.append(style);
}else if(page==='catalogo-nuevo.html'){section.append(grid);const anchor=document.querySelector('.contacto, footer');if(anchor)anchor.before(section);else document.body.append(section);}

const search=el('input');search.type='search';search.placeholder='Buscar en los nuevos productos…';search.setAttribute('aria-label','Buscar nuevos productos');search.style.cssText='width:100%;padding:12px;border:1px solid #e6bdce;border-radius:10px;margin-bottom:16px';if(page==='catalogo-nuevo.html')section.insertBefore(search,grid);

const dialog=el('dialog','bs-dialog bs-mobile-viewer'),bar=el('div','bs-dialog-bar'),area=el('div','bs-zoom-area'),large=el('img'),heading=el('div','bs-view-title'),title=el('strong'),foot=el('div','bs-view-foot'),controls=el('div','bs-view-controls'),percent=el('span','','100%');
heading.append(el('small','','BELLA SHOP'),title);bar.append(heading);
function control(label,name,act){const b=el('button','bs-view-control',label);b.type='button';b.setAttribute('aria-label',name);b.onclick=act;return b}
const close=control('×','Cerrar imagen',()=>dialog.close()),minus=control('−','Reducir zoom',()=>scale(zoom-.5)),plus=control('+','Ampliar zoom',()=>scale(zoom+.5)),reset=control('↺','Restablecer zoom',()=>{zoom=1;x=y=0;paint()});
bar.append(close);area.append(large);large.draggable=false;controls.append(minus,percent,plus,reset);foot.append(el('small','','Separa dos dedos para ampliar'),controls);dialog.append(bar,area,foot);document.body.append(dialog);
let zoom=1,x=0,y=0,w=0,h=0,priorOverflow='',origin=null,gesture=null;const pointers=new Map();
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
function paint(){const bx=Math.max(0,(w*zoom-area.clientWidth)/2),by=Math.max(0,(h*zoom-area.clientHeight)/2);x=clamp(x,-bx,bx);y=clamp(y,-by,by);large.style.transform='translate(calc(-50% + '+x+'px),calc(-50% + '+y+'px)) scale('+zoom+')';percent.textContent=Math.round(zoom*100)+'%';minus.disabled=reset.disabled=zoom<=1;plus.disabled=zoom>=4;area.style.cursor=zoom>1?'grab':'zoom-in'}
function fit(){if(!large.naturalWidth||!area.clientWidth)return;const f=Math.min(area.clientWidth/large.naturalWidth,area.clientHeight/large.naturalHeight);w=large.naturalWidth*f;h=large.naturalHeight*f;large.style.width=w+'px';large.style.height=h+'px';paint()}
function scale(n,px=0,py=0){n=clamp(n,1,4);const f=n/zoom;x=px-(px-x)*f;y=py-(py-y)*f;zoom=n;paint()}
function local(px,py){const r=area.getBoundingClientRect();return [px-r.left-r.width/2,py-r.top-r.height/2]}
function begin(){const a=[...pointers.values()];if(a.length>=2){const mid=local((a[0].x+a[1].x)/2,(a[0].y+a[1].y)/2);gesture={dist:Math.max(1,Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)),mid,zoom,x,y}}else if(a.length===1)gesture={px:a[0].x,py:a[0].y,x,y};else gesture=null}
area.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button!==0)return;pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});area.setPointerCapture(e.pointerId);begin()});
area.addEventListener('pointermove',e=>{if(!pointers.has(e.pointerId)||!gesture)return;pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});const a=[...pointers.values()];if(a.length>=2&&gesture.dist){const mid=local((a[0].x+a[1].x)/2,(a[0].y+a[1].y)/2);zoom=clamp(gesture.zoom*Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)/gesture.dist,1,4);const f=zoom/gesture.zoom;x=mid[0]-(gesture.mid[0]-gesture.x)*f;y=mid[1]-(gesture.mid[1]-gesture.y)*f;paint()}else if(a.length===1&&gesture.px!==undefined){x=gesture.x+a[0].x-gesture.px;y=gesture.y+a[0].y-gesture.py;paint()}});
for(const name of ['pointerup','pointercancel','lostpointercapture'])area.addEventListener(name,e=>{pointers.delete(e.pointerId);begin()});
area.addEventListener('wheel',e=>{e.preventDefault();scale(zoom*Math.exp(-e.deltaY*.002),...local(e.clientX,e.clientY))},{passive:false});
area.addEventListener('dblclick',e=>scale(zoom>1?1:2,...local(e.clientX,e.clientY)));
large.addEventListener('load',fit);window.addEventListener('resize',()=>{if(dialog.open)fit()});
dialog.addEventListener('close',()=>{document.body.style.overflow=priorOverflow;pointers.clear();gesture=null;large.removeAttribute('src');origin?.focus({preventScroll:true})});
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
function open(row){if(dialog.open)return;origin=document.activeElement;zoom=1;x=y=w=h=0;pointers.clear();title.textContent=row.title||'Vista del producto';large.alt=title.textContent;large.style.width=large.style.height='0px';large.src=media(row.image_path);area.classList.toggle('bs-pastel',!!row.pastel);priorOverflow=document.body.style.overflow;dialog.showModal();document.body.style.overflow='hidden';fit();paint()}

function cart(){try{const a=JSON.parse(localStorage.getItem('bellaShopCarrito')||'[]');return Array.isArray(a)?a:[]}catch{return []}}
function usedStock(row,p,items=cart()){const aliases=new Set([row.code,p?.codigo,p?.codigo_original_odoo,p?.referencia_interna,p?.codigo_barras].filter(Boolean).map(B.norm));return items.filter(x=>(row._legacyKey&&x.clave===row._legacyKey)||[x.codigo,x.baseRef,x.referencia].some(v=>v&&aliases.has(B.norm(v)))).reduce((n,x)=>n+(Number(x.cantidad)||0),0)}
function productoPorPublicacion(row){
 const producto=inv[row.code];
 return producto && row.id==='fc192a42-bbdf-4d92-a999-71ce1b336f20' ? {...producto,precio_venta:14000} : producto;
}
function add(row,p,q,msg){const stock=Math.max(0,Math.floor(Number(p.disponible)||0));const price=Number(p.precio_venta);const a=cart(),id='BS:'+row.category+':'+row.code+':'+row.variant;const used=usedStock(row,p,a);if(!Number.isInteger(q)||q<1||q+used>stock||!Number.isFinite(price)||price<=0){msg.textContent='Cantidad o precio no disponible.';return}const hit=a.find(x=>x.clave===id||(row._legacyKey&&x.clave===row._legacyKey));if(hit){hit.codigo=row.code;hit.cantidad+=q;hit.precio=price;hit.nombre=displayName(row);hit.color=row.filter_values?.multi_tone||row.variant||'';hit.mediaId=row.id;if(row._legacyKey)hit.imagen=media(row.image_path)}else a.push({clave:id,key:id,codigo:row.code,nombre:displayName(row),referencia:row.reference||row.code,precio:price,cantidad:q,imagen:media(row.image_path),...((row.filter_values?.multi_tone||row.variant)?{color:row.filter_values?.multi_tone||row.variant}:{}),mediaId:row.id});try{localStorage.setItem('bellaShopCarrito',JSON.stringify(a));msg.textContent='✓ Agregado al pedido';window.dispatchEvent(new Event('bellashop:cart'))}catch{msg.textContent='No se pudo guardar el pedido.'}}
function nativeTone(row,p){
 const ref=String(row.reference||'').trim(),variant=String(row.filter_values?.multi_tone||row.variant||'').trim();
 if(variant&&row.filter_values?.shared_colors)return variant;
 if(ref!==String(row.code)&&/^\d{1,4}$/.test(ref))return ref;
 return B.queenTone?.(page,row.title)||B.queenTone?.(page,p?.nombre)||ref||row.code;
}
function nativeCard(row){
 const p=productoPorPublicacion(row),price=Number(p?.precio_venta),stock=Math.max(0,Math.floor(Number(p?.disponible)||0)),valid=Number.isFinite(price)&&price>0,ok=stock>0&&valid,tone=nativeTone(row,p);
 const c=el('article','producto bs-native-card'+(ok?'':' no-disponible'));c.dataset.bsMediaId=String(row.id);c.dataset.codigo=row.code;c.dataset.ref=tone;c.dataset.stock=String(ok?stock:0);
 const wrap=el('div','imagen-contenedor'+(row.pastel?' bs-pastel':'')),photo=el('button','bs-native-photo'),img=el('img'),badge=el('span','badge',ok?'DISPONIBLE':!p?'CÓDIGO NO ENCONTRADO':'NO DISPONIBLE');
 photo.type='button';photo.setAttribute('aria-label','Ampliar imagen de '+row.title);img.src=media(row.image_path);img.alt=row.title;img.loading='lazy';photo.append(img);photo.onclick=()=>open(row);wrap.append(photo,badge);
 const info=el('div','info'),st=el('div','stock',ok?'Disponibles: '+stock:''),unavailable=el('div','no-disponible-bloque',!p?'CÓDIGO NO ENCONTRADO':!valid?'PRECIO NO DISPONIBLE':'TEMPORALMENTE NO DISPONIBLE');
 info.append(el('div','tipo',page==='vitral-queenigth.html'?'VITRAL QUEENIGTH':'ESMALTE SEMIPERMANENTE'),el('h3','',displayName(row)),el('div','ref','REF. '+tone),el('div','precio',valid?money(price):'Precio no disponible'),el('div','unidad','Precio por unidad'),st,unavailable);
 const control=el('div','cantidad'),minus=el('button','menos','−'),qty=el('input','cantidad-input'),plus=el('button','mas','+'),total=el('div','total'),sum=el('strong'),buy=el('button','agregar','AGREGAR AL PEDIDO'),msg=el('div','stock');
 qty.type='number';qty.min='1';qty.value='1';qty.setAttribute('aria-label','Cantidad');minus.type=plus.type=buy.type='button';minus.setAttribute('aria-label','Restar cantidad');plus.setAttribute('aria-label','Sumar cantidad');msg.setAttribute('role','status');
 control.append(minus,qty,plus);total.append(el('span','','Total'),sum);info.append(el('div','cantidad-titulo','CANTIDAD'),control,total,buy,msg);c.append(wrap,info);
 function update(){const max=ok?Math.max(0,stock-usedStock(row,p)):0,q=Math.max(1,Math.min(max||1,Math.floor(Number(qty.value)||1)));qty.value=String(q);qty.max=String(max||1);qty.disabled=buy.disabled=!ok||max<=0;minus.disabled=!ok||q<=1||max<=0;plus.disabled=!ok||max<=q;sum.textContent=ok&&max?money(q*price):'—';if(ok)st.textContent=max?'Disponibles: '+max:'Ya tienes todas las unidades en tu pedido'}
 minus.onclick=()=>{qty.value=String(Number(qty.value)-1);update()};plus.onclick=()=>{qty.value=String(Number(qty.value)+1);update()};qty.oninput=qty.onchange=update;buy.onclick=()=>{update();if(!buy.disabled)add(row,p,Number(qty.value),msg);update()};window.addEventListener('bellashop:cart',()=>{if(c.isConnected)update()});update();return c;
}
function card(row){
 if(nativeGrid)return nativeCard(row);
 const p=productoPorPublicacion(row),stock=Math.max(0,Math.floor(Number(p?.disponible)||0)),price=Number(p?.precio_venta),valid=Number.isFinite(price)&&price>0,ok=stock>0&&valid;
 const c=el('article','bs-media-card'),photo=el('button','bs-photo'+(row.pastel?' bs-pastel':'')),img=el('img');
 photo.type='button';photo.setAttribute('aria-label','Ampliar '+row.title);img.src=media(row.image_path);img.alt=row.title;img.loading='lazy';img.decoding='async';photo.append(img);photo.onclick=()=>open(row);c.append(photo);
 const info=el('div','bs-info'),st=el('div','bs-stock'+(!ok?' bs-unavailable':''),!p?'CÓDIGO NO ENCONTRADO':!valid?'PRECIO NO DISPONIBLE':ok?stock+' disponibles':'TEMPORALMENTE NO DISPONIBLE');
 info.append(el('h3','bs-name',displayName(row)),el('div','bs-ref',row.reference||row.code),el('strong','bs-price',valid?money(price)+' c/u':'Precio no disponible'),st);
 if(page==='catalogo-nuevo.html'){const a=el('a','bs-ref',B.label(row.category));a.href=new URL(row.category,root);info.append(a)}
 if(ok){
 const actions=el('div','bs-action'),control=el('div','bs-qty'),qty=el('input'),minus=el('button','','−'),plus=el('button','','+'),btn=el('button','bs-button','AGREGAR AL PEDIDO'),msg=el('div','bs-ref'),total=el('div','bs-total'),sum=el('strong');
 total.append(document.createTextNode('Total: '),sum);qty.type='number';qty.min='1';qty.value='1';qty.setAttribute('aria-label','Cantidad');minus.type=plus.type=btn.type='button';minus.setAttribute('aria-label','Restar cantidad');plus.setAttribute('aria-label','Sumar cantidad');msg.setAttribute('role','status');
 const limit=()=>Math.max(0,stock-usedStock(row,p));
 function update(){const max=limit(),q=Math.max(1,Math.min(max||1,Math.floor(Number(qty.value)||1)));qty.max=String(max);qty.value=String(q);qty.disabled=btn.disabled=max<=0;minus.disabled=max<=0||q<=1;plus.disabled=max<=q;sum.textContent=max?money(q*price):'—';st.textContent=max?max+' disponibles':'Ya tienes todas las unidades en tu pedido'}
 minus.onclick=()=>{qty.value=String(Number(qty.value)-1);update()};plus.onclick=()=>{qty.value=String(Number(qty.value)+1);update()};qty.onchange=qty.oninput=update;btn.onclick=()=>{update();if(!btn.disabled)add(row,p,Number(qty.value),msg);update()};control.append(minus,qty,plus);actions.append(control,btn);info.append(total,actions,msg);update();
 window.addEventListener('bellashop:cart',()=>{if(c.isConnected)update()});
 }
 c.append(info);return c
}
/* Reuse the existing individual-product card DOM rather than making a second design. */
function integrateClassic(rows){
 const remaining=[];
 if(page==='catalogo-nuevo.html'||typeof window.BellaCatalogIntegrate==='function'||typeof B.scanFilters!=='function'||B.scanFilters(document).length)return rows;
 const templates=[...document.querySelectorAll('.producto-card[data-codigo-odoo]')].filter(t=>t.querySelector('.producto-imagen-wrap img')&&t.querySelector('.producto-ref')&&t.querySelector('.producto-precio')&&t.querySelector('.stock-producto')&&t.querySelector('.contenido-disponible')&&t.querySelector('.contenido-agotado')&&t.querySelector('.cantidad-producto input')&&t.querySelector('.btn-agregar-producto')&&t.querySelector('.producto-total strong'));
 if(!templates.length)return rows;
 for(const row of rows){
    const p=productoPorPublicacion(row),ml=String(row.title).match(/\b(\d+(?:[.,]\d+)?)\s*ML\b/i)?.[1],tone=independentColor(row)?(row.filter_values?.multi_tone||row.variant):String(row.title).match(/\bREF\.?\s*[:\-]?\s+(.+)$/i)?.[1]?.trim()||(row.reference&&row.reference!==row.code&&!/^\d{8,}$/.test(row.reference)?row.reference:row.title);
  if(!p){remaining.push(row);continue}
  const existing=templates.filter(t=>t.dataset.codigoOdoo===row.code);
  if(existing.length===1&&!row.variant){const t=existing[0];if(row.filter_values?.display_edited){t.querySelector('.producto-ref').textContent=String(row.title).toUpperCase();t.dataset.ref=row.title}const im=t.querySelector('.producto-imagen-wrap img'),wrap=im.closest('.producto-imagen-wrap');const prev=im.src;im.removeAttribute('srcset');im.removeAttribute('onerror');im.src=media(row.image_path);im.style.objectFit='contain';if(row.pastel){wrap.classList.add('bs-pastel');im.style.background='transparent'}im.addEventListener('error',()=>im.src=prev,{once:true});continue}
  if(existing.length&&!independentColor(row)){remaining.push(row);continue}
  const same=ml?templates.filter(t=>new RegExp('\\b'+ml.replace(/[.,]/g,'[.,]')+'\\s*ML\\b','i').test(t.querySelector('.producto-tipo')?.textContent||'')):templates;
  const t0=existing[0]||same[0]||templates[0];if(!t0.parentElement){remaining.push(row);continue}
  if(!existing.length&&!same.length&&ml&&new Set(templates.map(t=>t.parentElement)).size>1){remaining.push(row);continue}
  const t=t0.cloneNode(true);t.hidden=false;t.classList.remove('oculto','agotado');t.dataset.codigoOdoo=row.code;t.dataset.ref=tone;t.dataset.bsMediaId=row.id;delete t.dataset.sinCodigo;
  for(const n of [t,...t.querySelectorAll('*')]){n.removeAttribute('id');for(const a of [...n.attributes])if(/^on/i.test(a.name))n.removeAttribute(a.name)}
  const set=(sel,v)=>{const n=t.querySelector(sel);if(n)n.textContent=v};
  const wrap=t.querySelector('.producto-imagen-wrap'),im=wrap.querySelector('img');im.removeAttribute('srcset');im.src=media(row.image_path);im.alt=row.title;im.loading='lazy';im.style.objectFit='contain';im.style.background='transparent';wrap.classList.toggle('bs-pastel',!!row.pastel);
  if(t.querySelector('.producto-tipo')&&ml)set('.producto-tipo',t0.querySelector('.producto-tipo').textContent.replace(/\b\d+(?:[.,]\d+)?\s*ml\b/i,ml+' ml'));
  set('.producto-ref',tone.toUpperCase());const price=Number(p.precio_venta),stock=Math.max(0,Math.floor(Number(p.disponible)||0)),ok=stock>0&&Number.isFinite(price)&&price>0;t.dataset.precio=ok?String(price):'';
  set('.producto-precio',Number.isFinite(price)&&price>0?money(price)+' c/u':'Precio no disponible');set('.stock-producto',ok?stock+' unidad'+(stock===1?'':'es')+' disponible'+(stock===1?'':'s'):'Temporalmente no disponible');
  const estado=t.querySelector('.estado-producto');if(estado){estado.textContent=ok?'DISPONIBLE':'NO DISPONIBLE';estado.classList.toggle('estado-disponible',ok);estado.classList.toggle('estado-agotado',!ok)}
  t.classList.toggle('agotado',!ok);t.querySelector('.contenido-disponible').style.display=ok?'':'none';const unavailable=t.querySelector('.contenido-agotado');unavailable.style.display=ok?'none':'';unavailable.textContent='TEMPORALMENTE NO DISPONIBLE';
  const qty=t.querySelector('.cantidad-producto input'),buttons=t.querySelectorAll('.cantidad-producto button'),buy=t.querySelector('.btn-agregar-producto');qty.value='1';qty.max=String(stock);qty.disabled=!ok;buy.disabled=!ok;buttons.forEach(b=>b.disabled=!ok);
  const total=()=>{let q=Math.max(1,Math.min(stock||1,Math.floor(Number(qty.value)||1)));qty.value=String(q);set('.producto-total strong',ok?money(q*price):'—')};total();
  buttons[0]?.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();qty.value=String(Number(qty.value)-1);total()});buttons[1]?.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();qty.value=String(Number(qty.value)+1);total()});qty.addEventListener('input',total);qty.addEventListener('change',total);
  const msg=el('div','stock-producto');msg.setAttribute('role','status');buy.parentElement.after(msg);buy.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();total();add(row,p,Number(qty.value),msg);qty.value='1';total()});
  const zoom=wrap.querySelector('.ver-foto,.foto-ampliar');if(zoom){zoom.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();open(row)})}else{im.style.cursor='zoom-in';im.addEventListener('click',()=>open(row))}
  const grid=t0.parentElement,firstUnavailable=[...grid.children].find(c=>c.classList.contains('producto-card')&&c.classList.contains('agotado'));if(ok&&firstUnavailable)grid.insertBefore(t,firstUnavailable);else grid.append(t);
 }
 return remaining
}
if(!nativeGrid)added=integrateClassic(added);if(!added.length&&!chartRows.length){section.remove();return;}


 /* SPA: aroma-first grouped products. Missing options are display-only, never cart items. */
 function spaChartCard(group){
  group=[...group].sort((a,b)=>(Number(a.filter_values.multi_order)||0)-(Number(b.filter_values.multi_order)||0));
  const first=group[0],f=first.filter_values,amelow=isAmelowSpa(first),fresh=f.multi_group==='c2d79b4c-5bd6-4571-bd15-cbbddf5b0b37'||/MANTEQUILLA\s+FRESH.*BLIME/i.test(f.multi_name||first.title);
  const name=amelow?'MANTEQUILLA CORPORAL AMELOW':f.multi_name||first.title;
  const canBuy=r=>{const p=r&&productoPorPublicacion(r);return Number(p?.disponible)>0&&Number.isFinite(Number(p?.precio_venta))&&Number(p.precio_venta)>0};
  const normTone=v=>B.norm(v).replace(/[^A-Z0-9]/g,'');
  const toneOf=r=>String(r.filter_values?.multi_tone||r.reference||r.variant||'').trim();
  const niceTone=t=>({MARACUYA:'Maracuyá',NARANJA:'Naranja',CHICLE:'Chicle',LYCHE:'Lyche',BLUEBERRY:'Blueberry',DRAGONFRUIT:'Dragon Fruit'}[normTone(t)]||t);
  const sizeOf=r=>amelow?'150 ml':String(r.filter_values?.multi_size||'').trim();
  const sizes=[...new Set(group.map(sizeOf))],expected=amelow?['Lyche','Blueberry','Dragon Fruit']:fresh?['Maracuyá','Naranja','Chicle']:null;
  let size=sizes.find(s=>group.some(r=>sizeOf(r)===s&&canBuy(r)))??sizes[0],chosen=null,currentPhoto=group.find(canBuy)||first;
  const c=el('article','bs-media-card bs-chart-card bs-spa-chart'),photo=el('button','bs-chart-photo'+(currentPhoto.pastel?' bs-pastel':'')),img=el('img'),info=el('div','bs-info');
  photo.type='button';photo.setAttribute('aria-label','Ampliar '+name);img.src=media(currentPhoto.image_path);img.alt=name;img.loading='lazy';img.decoding='async';photo.append(img);photo.onclick=()=>open(currentPhoto);
  info.append(el('h3','bs-name',name));
  if(amelow)info.append(el('div','bs-spa-presentation','Presentación: 150 ml'));
  const zoom=el('button','bs-chart-zoom','Ver foto grande');zoom.type='button';zoom.onclick=()=>open(currentPhoto);info.append(zoom);
  const sizeBox=el('div','bs-chart-options'),tones=el('div','bs-chart-options bs-spa-tones'),price=el('strong','bs-price'),stock=el('div','bs-stock'),purchase=el('div','bs-spa-purchase'),actions=el('div','bs-action'),control=el('div','bs-qty'),qty=el('input'),minus=el('button','','−'),plus=el('button','','+'),buy=el('button','bs-button','AGREGAR AL PEDIDO'),msg=el('div','bs-ref'),total=el('div','bs-total'),sum=el('strong');
  qty.type='number';qty.min='1';qty.value='1';qty.setAttribute('aria-label','Cantidad');minus.type=plus.type=buy.type='button';minus.setAttribute('aria-label','Restar cantidad');plus.setAttribute('aria-label','Sumar cantidad');msg.setAttribute('role','status');
  control.append(minus,qty,plus);actions.append(control,buy);total.append(document.createTextNode('Total: '),sum);purchase.append(price,stock,total,actions,msg);
  if(!amelow&&(sizes.length>1||sizes[0])){
   if(sizes.length===1)info.append(el('div','bs-spa-presentation','Presentación: '+sizes[0]));
   else{info.append(el('div','bs-ref','Presentación'),sizeBox);for(const s of sizes){const b=el('button','bs-chart-option',s||'Única');b.type='button';b.disabled=!group.some(r=>sizeOf(r)===s&&canBuy(r));b.setAttribute('aria-pressed',String(s===size));b.onclick=()=>{size=s;for(const k of sizeBox.querySelectorAll('button'))k.setAttribute('aria-pressed',String(k===b));draw()};sizeBox.append(b)}}
  }
  const toneLabel=el('div','bs-ref bs-spa-option-label',amelow||fresh?'Aroma':'Selecciona una referencia');info.append(toneLabel,tones,purchase);
  function remaining(){const p=chosen&&productoPorPublicacion(chosen);return p?Math.max(0,Math.floor(Number(p.disponible)||0)-usedStock(chosen,p)):0}
  function update(){
   const p=chosen&&productoPorPublicacion(chosen),max=remaining(),valid=!!p&&canBuy(chosen),q=Math.max(1,Math.min(max||1,Math.floor(Number(qty.value)||1)));
   price.textContent=valid?money(Number(p.precio_venta))+' c/u':'Precio no disponible';
   stock.textContent=valid?(max?max+(f.shared_colors?' unidades disponibles en total':' disponibles'):'Ya tienes todas las unidades en tu pedido'):'TEMPORALMENTE NO DISPONIBLE';
   stock.classList.toggle('bs-unavailable',!valid);qty.value=String(q);qty.max=String(max||1);qty.disabled=buy.disabled=!valid||max<=0;minus.disabled=buy.disabled||q<=1;plus.disabled=buy.disabled||q>=max;sum.textContent=valid&&max?money(q*Number(p.precio_venta)):'—';
  }
  function select(row){chosen=canBuy(row)?row:null;qty.value='1';msg.textContent='';if(chosen){currentPhoto=chosen;if(f.multi_layout!=='options')img.src=media(chosen.image_path);img.alt=name+' · '+niceTone(toneOf(chosen));photo.classList.toggle('bs-pastel',!!chosen.pastel)}for(const b of tones.querySelectorAll('button'))b.setAttribute('aria-pressed',String(!!chosen&&b.dataset.row===String(chosen.id)));update()}
  function draw(){
   tones.replaceChildren();
   const matching=group.filter(r=>sizeOf(r)===size),options=matching.map(row=>({label:niceTone(toneOf(row)),row}));
   if(expected)for(const label of expected)if(!options.some(o=>normTone(o.label)===normTone(label)))options.push({label,row:null});
   if(expected)options.sort((a,b)=>{const order=x=>{const i=expected.findIndex(t=>normTone(t)===normTone(x.label));return i<0?expected.length:i};return order(a)-order(b)});
   for(const {label,row} of options){
    const disabled=!canBuy(row),p=row?productoPorPublicacion(row):amelow&&normTone(label)==='DRAGONFRUIT'?inv.DRAGONFRUIT:null;
    const status=disabled?(p&&Number(p.disponible)<=0?'Agotado':'No disponible'):'';
    const b=el('button','bs-chart-option bs-spa-tone');b.type='button';b.disabled=disabled;b.dataset.row=row?String(row.id):'';b.setAttribute('aria-pressed','false');b.setAttribute('aria-label',label+(status?', '+status:''));
    b.append(el('span','bs-spa-tone-name',label));if(disabled)b.append(el('span','bs-spa-tone-status','× '+status));b.onclick=()=>{if(!b.disabled)select(row)};tones.append(b);
   }
   select(matching.find(r=>r===chosen&&canBuy(r))||matching.find(canBuy)||null);
  }
  minus.onclick=()=>{qty.value=String(Number(qty.value)-1);update()};plus.onclick=()=>{qty.value=String(Number(qty.value)+1);update()};qty.oninput=qty.onchange=update;
  buy.onclick=()=>{update();if(chosen&&!buy.disabled)add(chosen,productoPorPublicacion(chosen),Number(qty.value),msg);qty.value='1';update()};
  window.addEventListener('bellashop:cart',()=>{if(c.isConnected)update()});
  draw();c.append(photo,info);return c;
 }
function chartCard(group){if(page==='spa.html')return spaChartCard(group);group.sort((a,b)=>(Number(a.filter_values.multi_order)||0)-(Number(b.filter_values.multi_order)||0));const first=group[0],f=first.filter_values,shared=!!f.shared_colors,canBuy=r=>Number(inv[r.code]?.disponible)>0&&Number.isFinite(Number(inv[r.code]?.precio_venta))&&Number(inv[r.code].precio_venta)>0;const c=el('article','bs-media-card bs-chart-card'),photo=el('button','bs-chart-photo'+(first.pastel?' bs-pastel':''));photo.type='button';photo.setAttribute('aria-label','Ampliar '+f.multi_name);const img=el('img');img.src=media(first.image_path);img.alt=f.multi_name;img.loading='lazy';photo.append(img);let currentPhoto=first;photo.onclick=()=>open(currentPhoto);const info=el('div','bs-info');info.append(el('h3','bs-name',f.multi_name));const zoom=el('button','bs-chart-zoom',shared?'Ver foto grande':'Ver carta grande');zoom.type='button';zoom.onclick=()=>open(currentPhoto);info.append(zoom);if(page==='catalogo-nuevo.html'){const a=el('a','bs-ref',B.label(first.category));a.href=new URL(B.categoryPages?.[first.category]||first.category,root);info.append(a)}const prep=page.startsWith("preparadores/"),limas=page==='limas.html',avail=group.filter(canBuy);if(!avail.length&&!prep){info.append(el('p','bs-stock','TEMPORALMENTE NO DISPONIBLE'));c.append(photo,info);return c}const choices=prep?group:avail,sizes=[...new Set(choices.map(r=>r.filter_values.multi_size||''))];const normalizePresentation=v=>String(v||'').toLowerCase().replace(/\s+/g,'');
const sizeOnly=!shared&&group.every(r=>{const rf=r.filter_values,s=normalizePresentation(rf.multi_size),t=normalizePresentation(rf.multi_tone||r.reference);return !!s&&(!t||s===t)})&&new Set(group.map(r=>normalizePresentation(r.filter_values.multi_size))).size===group.length;
let size=(prep||sizeOnly||limas)?(sizes.find(s=>avail.some(r=>(r.filter_values.multi_size||'')===s))??sizes[0]):sizes[0],chosen=null;const sizeBox=el('div','bs-chart-options'),tones=el('div','bs-chart-options'),price=el('strong',limas?'bs-price':''),stock=el('div','bs-stock'),actions=el('div','bs-action'),qty=el('input'),buy=el('button','bs-button','Agregar al pedido'),msg=el('div','bs-ref');qty.type='number';qty.min='1';qty.value='1';qty.setAttribute('aria-label','Cantidad');buy.type='button';msg.setAttribute('role','status');actions.append(qty,buy);
function select(r){chosen=r;if(shared&&r){currentPhoto=r;if(f.multi_layout!=='options')img.src=media(r.image_path);img.alt=f.multi_name+' · '+r.filter_values.multi_tone;photo.classList.toggle('bs-pastel',!!r.pastel)}for(const b of tones.querySelectorAll('button')){const on=b.dataset.row===String(r?.id);b.setAttribute('aria-pressed',String(on))}const p=r?inv[r.code]:null;price.textContent=r?money(Number(p.precio_venta))+(limas?' c/u':''):(f.multi_layout==='options'?'Selecciona una opción':'Selecciona una referencia');const max=r?Math.max(0,Math.floor(Number(p.disponible))-usedStock(r,p)):0;stock.textContent=r?max+(shared?' unidades disponibles en total':' disponibles'):prep&&!avail.length?'TEMPORALMENTE NO DISPONIBLE':'';qty.value='1';qty.max=String(max||1);buy.disabled=qty.disabled=!r||max<=0;msg.textContent=''}
function draw(){tones.replaceChildren();const matching=choices.filter(r=>(r.filter_values.multi_size||'')===size);if(sizeOnly){select(matching.find(canBuy)||null);return}for(const r of matching){const label=r.filter_values.multi_tone||r.reference,b=el('button','bs-chart-option',label);b.type='button';b.dataset.row=String(r.id);if(prep){b.disabled=!canBuy(r);b.setAttribute('aria-label',label+(b.disabled?', no disponible':', disponible'));}b.onclick=()=>{if(!b.disabled)select(r)};tones.append(b)}select((prep||limas)?(avail.find(r=>(r.filter_values.multi_size||'')===size)||null):null)}
if(sizes.length>1||sizes[0]){info.append(el('div','bs-ref','Presentación'));for(const s of sizes){const b=el('button','bs-chart-option',s||'Única');b.type='button';if(prep){b.disabled=!avail.some(r=>(r.filter_values.multi_size||'')===s);b.setAttribute('aria-label',(s||'Única')+(b.disabled?', no disponible':', disponible'))}b.setAttribute('aria-pressed',String(s===size&&!b.disabled));b.onclick=()=>{if(b.disabled)return;size=s;for(const k of sizeBox.querySelectorAll('button'))k.setAttribute('aria-pressed',String(k===b));draw()};sizeBox.append(b)}info.append(sizeBox)}if(!sizeOnly)info.append(el('div','bs-ref',f.multi_layout==='options'?'Selecciona una opción':shared?'Selecciona el color':'Selecciona una referencia'),tones);info.append(price,stock,actions,msg);if(shared)info.append(el('small','bs-ref',f.multi_layout==='options'?'Existencias compartidas entre todas las opciones.':'Existencias compartidas entre todos los colores.'));buy.onclick=()=>{if(chosen){add(chosen,inv[chosen.code],Number(qty.value),msg);const result=msg.textContent;select(chosen);msg.textContent=result}};draw();c.append(photo,info);return c}
function renderNative(){
 const available=r=>Number(inv[r.code]?.disponible)>0&&Number.isFinite(Number(inv[r.code]?.precio_venta))&&Number(inv[r.code].precio_venta)>0;
 const groups=new Map();
 for(const r of chartRows){const k=r.category+'|'+r.filter_values.multi_group;if(!groups.has(k))groups.set(k,[]);groups.get(k).push(r)}
 // A publication accidentally confirmed as new for the exact historical code
 // replaces that card, not a second copy. Intentional color variants stay separate.
 for(const r of added){
   if(!r.variant&&!r.filter_values?.shared_colors){
     const prior=[...grid.children].find(c=>!c.dataset.bsMediaId&&c.dataset.codigo===r.code&&!c.hidden&&!c.inert);
     if(prior){r._legacyKey=(page==='vitral-queenigth.html'?'queenigth-vitral-':'queenigth-color-')+prior.dataset.ref;prior.remove()}
   }
   grid.append(card(r));
 }
 for(const g of groups.values()){const c=chartCard(g);c.classList.add('bs-native-chart');c.dataset.bsMediaId=String(g[0].id);c.dataset.ref=nativeTone(g[0],inv[g[0].code]);c.dataset.stock=g.some(available)?'1':'0';grid.append(c)}
 const compare=(a,b)=>Number(Number(b.dataset.stock)>0)-Number(Number(a.dataset.stock)>0)||String(a.dataset.ref||'').localeCompare(String(b.dataset.ref||''),'es',{numeric:true,sensitivity:'base'});
 [...grid.children].sort(compare).forEach(c=>grid.append(c));
 if(location.hash==='#bs-media')grid.scrollIntoView({block:'start'});
}
/* The native product grid is the only catalog layout. The standalone new-products
   page may still search across categories. */
const suppliedGridSelectors={
 'tips y press on/index.html':'#grid',
 'electricos/electricos.html':'#productos',
 'herramientas/index.html':'#productos',
 'pinceles/index.html':'#productos',
 'removedores/removedores.html':'#productos',
 'gel-nail-art/spider-gel.html':'#productos',
 'liquido-moldeador.html':'#productos',
 'masglo-bases.html':'#productos',
 'masglo-brillos.html':'#productos',
 'esmaltes-ilu/tonos-ilu.html':'main.wrap'
};
const generatedHosts=new WeakMap();
function attachGrid(container){
 if(!container)return null;
 let host=generatedHosts.get(container);if(host?.isConnected)return host;
 host=el('div','bs-media-grid bs-integrated-grid');host.style.cssText='width:100%;max-width:1220px;margin:20px auto 0';container.append(host);generatedHosts.set(container,host);return host;
}
function targetFor(row){
 if(page==='catalogo-nuevo.html')return grid;
 if(page==='polygel/polygel.html'){
  const cat=row.filter_values?.cat||'polygel',specific=document.getElementById('productos-'+cat);if(specific)return specific;
 }
 const explicit=suppliedGridSelectors[page];
 if(explicit){const host=document.querySelector(explicit);if(host){if(page==='esmaltes-ilu/tonos-ilu.html')return attachGrid(host);return host}}
 const known=[...document.querySelectorAll('#gridProductos,#productosGrid,#grid,.productos-grid,.saturados-grid,.grid-productos,.acrilicos-grid,.producto-grid,.grid')].filter(g=>!g.closest('.bs-media-section,.bs-integrated-grid,header,footer,.bs-dialog')&&!g.matches('.ref-grid')&&getComputedStyle(g).display==='grid');
 if(known.length){const matching=known.find(g=>[...g.children].some(c=>c.dataset.ml&&String(c.dataset.ml)===String(row.filter_values?.ml)));return matching||known[0]}
 const empty=document.querySelector('.bs-empty-placeholder,.vacio');
 if(empty&&!empty.closest('header,footer')){let host=generatedHosts.get(empty);if(!host?.isConnected){host=el('div','bs-media-grid bs-integrated-grid');host.style.cssText='max-width:1220px;margin:24px auto;padding:0 5%';empty.before(host);empty.hidden=true;generatedHosts.set(empty,host)}return host}
 const parent=document.querySelector('.producto-carta,section.producto,.productos-contenido,.productos-seccion,main.contenido,main.catalogo,main,.seccion,.catalogo');
 if(parent)return attachGrid(parent);
 const anchor=document.querySelector('.contacto,footer');let host=document.getElementById('bs-media');
 if(!host){host=el('div','bs-media-grid bs-integrated-grid');host.id='bs-media';host.style.cssText='max-width:1220px;margin:24px auto;padding:0 5%';if(anchor)anchor.before(host);else document.body.append(host)}
 return host;
}
const available=r=>{const p=productoPorPublicacion(r);return Number(p?.disponible)>0&&Number.isFinite(Number(p?.precio_venta))&&Number(p.precio_venta)>0};
function activeFilters(){
 const active={};
 for(const b of document.querySelectorAll('button.activo,button.active,button[aria-pressed="true"]')){
  if(b.closest('[hidden],.bs-media-card,.bs-dialog')||!b.getClientRects().length)continue;
  for(const k of ['ml','cat','tipo','forma','color','filtro','zona','uso','complemento','herramienta'])if(b.dataset[k]&&!/^(todos?|todas?|all|menor|mayor)$/i.test(b.dataset[k])&&!(k==='forma'&&b.dataset[k]==='color'))active[k]=b.dataset[k];
  const m=b.getAttribute('onclick')?.match(/filtrarProductos\(['"]([^'"]+)['"]/);if(m&&!/^(todos?|todas?)$/i.test(m[1]))active.cat=m[1];
 }
 for(const key of ['conexion','rpm','watts','tipo-lampara']){const select=document.getElementById(key);if(select&&(select.getClientRects().length||(page==='electricos/electricos.html'&&key==='tipo-lampara'&&select.dataset.bsInternalFilter==='true'))&&select.value&&!B.allFilter(select.value))active[key]=select.value}
 return active;
}
const filterMatch=(r,filters)=>Object.entries(filters).every(([k,v])=>{const value=page==='limas.html'&&k==='tipo'?B.limaType((r.filter_values?.multi_name||'')+' '+r.title+' '+(inv[r.code]?.nombre||'')+' '+r.code,r.filter_values?.tipo):r.filter_values?.[k]??(page==='spa.html'&&k==='tipo'?B.spaType((r.filter_values?.multi_name||'')+' '+r.title+' '+(inv[r.code]?.nombre||'')):undefined);if(page==='spa.html'&&k==='tipo'&&v==='exfoliantes'&&(value==='sal'||Array.isArray(value)&&value.includes('sal')))return true;return Array.isArray(value)?value.map(String).includes(v):String(value??'')===v});
const groups=new Map();for(const r of chartRows){const k=r.category+'|'+r.filter_values.multi_group;if(!groups.has(k))groups.set(k,[]);groups.get(k).push(r)}
const publications=[...added.map(r=>({rows:[r],make:()=>card(r)})),...[...groups.values()].map(rows=>({rows,make:()=>chartCard(rows)}))];
const knownNodes=new Map();
function buildEntry(entry){
 let node=knownNodes.get(entry);if(node)return node;node=entry.make();node.dataset.bsMediaId=String(entry.rows[0].id);node.dataset.bsIntegrated='true';node.dataset.ref=entry.rows[0].reference||entry.rows[0].code;node.dataset.stock=entry.rows.some(available)?'1':'0';for(const [k,v] of Object.entries(entry.rows[0].filter_values||{})){if(['ml','cat','tipo','forma','color','filtro','zona','uso','complemento'].includes(k)&&typeof v==='string')node.dataset[k]=v}
 knownNodes.set(entry,node);return node;
}
const integrationStyle=el('style');integrationStyle.textContent='[data-bs-integrated=true]{border-radius:24px;border-color:#f0d8e1;box-shadow:0 12px 30px #602a3d14;color:#382a30;min-width:0}[data-bs-integrated=true][hidden]{display:none!important}[data-bs-integrated=true] .bs-name{font:500 23px/1.2 Georgia,serif;text-transform:uppercase}[data-bs-integrated=true] .bs-price{color:#d94a79;font-weight:900;font-size:21px}[data-bs-integrated=true] .bs-info{display:flex;flex-direction:column;padding:19px;gap:8px}[data-bs-integrated=true] .bs-button{background:#e65385;border-radius:40px;min-height:42px;font-size:11px;font-weight:900}[data-bs-integrated=true] .bs-stock{color:#2b8252;font-weight:700}[data-bs-integrated=true] .bs-unavailable{color:#b84260;background:#fff1f4;border-radius:10px;padding:10px;text-align:center}[data-bs-integrated=true] .bs-action{flex-wrap:wrap}[data-bs-integrated=true] .bs-action .bs-button{flex:1}[data-bs-integrated=true] .bs-qty input{width:36px;border:0;background:none;padding:4px;text-align:center;font-weight:800}[data-bs-integrated=true] .bs-chart-option[aria-pressed=true]{background:#e65385;border-color:#e65385}[data-bs-integrated=true] .bs-chart-option{border-radius:999px;color:#d64e7b}[data-bs-integrated=true] .bs-chart-option[aria-pressed=true]{color:white}[data-bs-integrated=true] .bs-chart-option:disabled{opacity:.45;cursor:not-allowed}.bs-integrated-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}@media(max-width:900px){.bs-integrated-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:560px){.bs-integrated-grid{grid-template-columns:1fr}[data-bs-integrated=true] .bs-info{padding:14px}[data-bs-integrated=true] .bs-name{font-size:19px}}';
 if(page==='tips y press on/index.html')integrationStyle.textContent+='#grid>[data-bs-integrated=true]{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);align-items:center;min-height:0}#grid>[data-bs-integrated=true] .bs-info{padding:32px 38px}#grid>[data-bs-integrated=true] .bs-name{font-size:30px}@media(max-width:900px){#grid>[data-bs-integrated=true]{grid-template-columns:1fr}#grid>[data-bs-integrated=true] .bs-info{padding:24px 18px}#grid>[data-bs-integrated=true] .bs-name{font-size:24px}}';
 document.head.append(integrationStyle);
function renderIntegrated(){
 const filter=activeFilters(),query=page==='catalogo-nuevo.html'?B.norm(search.value):'';
 if(page==='catalogo-nuevo.html'){grid.replaceChildren();knownNodes.clear()}
 const ordered=[...publications].sort((a,b)=>Number(b.rows.some(available))-Number(a.rows.some(available)));
 for(const entry of ordered){
  const visible=entry.rows.some(r=>(page==='catalogo-nuevo.html'||filterMatch(r,filter))&&(!query||B.norm((r.filter_values?.multi_name||'')+' '+r.title+' '+r.reference+' '+r.code+' '+(r.variant||'')).includes(query)));
  const node=buildEntry(entry);node.hidden=!visible;
  const host=targetFor(entry.rows[0]);if(!host)continue;
  if(node.parentElement!==host){
   const unavailable=[...host.children].find(c=>!c.dataset.bsIntegrated&&(c.matches('.agotado,.no-disponible,[data-stock="0"]')));
   if(entry.rows.some(available)&&unavailable)host.insertBefore(node,unavailable);else host.append(node);
  }
  // Remove an old "empty" notice while an integrated card is visible.
  if(visible)for(const n of host.children)if(n!==node&&n.matches('.vacio,.bs-empty-placeholder,.sin-productos'))n.hidden=true;
 }
 if((page==='spa.html'||page==='limas.html')&&categoryEmpty){const visible=[...knownNodes.values()].some(n=>!n.hidden&&n.isConnected);categoryEmpty.hidden=visible;const message=Object.keys(filter).length?'No hay productos publicados para este filtro.':'Aún no hay productos publicados en esta categoría.';if(categoryEmpty.textContent!==message)categoryEmpty.textContent=message;}
}
if(nativeGrid){renderNative();return}
 if(page==='catalogo-nuevo.html'){search.value=new URLSearchParams(location.search).get('bsq')||'';search.oninput=renderIntegrated;renderIntegrated();if(location.hash==='#bs-media')section.scrollIntoView({block:'start'});return}
 renderIntegrated();
 let scheduled=false;const schedule=()=>{if(!scheduled){scheduled=true;requestAnimationFrame(()=>{scheduled=false;renderIntegrated()})}};
 document.addEventListener('click',e=>{if(e.target.closest('button[data-ml],button[data-cat],button[data-complemento],button[data-tipo],button[data-forma],button[data-color],button[data-filtro],.filtro-btn'))schedule()});
 document.addEventListener('change',e=>{if(e.target.matches('select'))schedule()});
 // Some older pages redraw the original grid when stock or filters change.
 // Reattach the same existing nodes, avoiding duplicate cards or event handlers.
 const gridObserver=new MutationObserver(records=>{if(records.some(m=>[...m.addedNodes,...m.removedNodes].some(n=>n.nodeType===1&&!n.matches?.('[data-bs-integrated=true]')&&!n.closest?.('[data-bs-integrated=true]'))||[...m.removedNodes].some(n=>n.nodeType===1&&n.matches?.('[data-bs-integrated=true]'))))schedule()});
 gridObserver.observe(document.body,{subtree:true,childList:true});
 const q=new URLSearchParams(location.search).get('bsq');if(q){const e=publications.find(e=>e.rows.some(r=>B.norm(r.code)===B.norm(q)||B.norm(r.reference)===B.norm(q)));if(e)knownNodes.get(e)?.scrollIntoView({block:'start'})}
})().catch(e=>console.warn('BellaShop catálogo integrado',e));

