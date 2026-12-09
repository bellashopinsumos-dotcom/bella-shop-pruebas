(()=>{'use strict';
const root=new URL('.',document.currentScript.src), api='https://xpnfdyfnaromfwkontid.supabase.co', key='sb_publishable_rDPaAHVm_DuCL7FBvQZ12Q_B24XlTcl', bucket='bellashop-catalogo', admin='af355592-ca3b-44a3-8866-a14e2d7f51f2';
const categoryPages={"chics-fashion-tradicional-categorias.html":"tradicional-chics-fashion/index.html","chics-fashion-tradicional.html":"tradicional-chics-fashion/carta-de-colores/index.html","chics-fashion-tradicional-bases.html":"tradicional-chics-fashion/bases/index.html","chics-fashion-tradicional-brillos.html":"tradicional-chics-fashion/brillos/index.html"};
const categories=["base-coat.html","base-rubber-color.html","base-rubber-transparente.html","bases-queenigth.html","bases-traslucidas-canm.html","bases-traslucidas-chics-fashion.html","bases-traslucidas-cloe.html","bases-traslucidas-latin.html","bases-traslucidas-muna.html","bases-traslucidas-munabb7ml.html","blooming-canm.html","brescia-bases.html","brescia-brillos.html","brescia-esmaltes.html","builder gel/index.html","carta-colores-canm.html","carta-colores-chics-fashion.html","carta-colores-cloe.html","carta-colores-latin.html","carta-colores-muna12ml.html","carta-colores-munabb7ml.html","carta-colores-queenigth.html","chics-fashion-tradicional.html","chics-fashion-tradicional-bases.html","chics-fashion-tradicional-brillos.html","craquelados-muna.html","electricos/electricos.html","esmaltes-ilu/base-rubber-force.html","esmaltes-ilu/color-nail-gel.html","esmaltes-ilu/ojo-de-gato.html","esmaltes-ilu/preparadores-bases.html","esmaltes-ilu/tonos-ilu.html","fluorescente-muna.html","gel de construccion/index.html","gel solido/index.html","gel-nail-art/gel-metalizado.html","gel-nail-art/gel-relieve.html","gel-nail-art/gel-saturacion.html","gel-nail-art/gel-solido.html","gel-nail-art/painting-gel.html","gel-nail-art/spider-gel.html","herramientas/index.html","jelly-muna.html","liquido-moldeador.html","liquidos.html","macarron-muna.html","masglo-bases.html","masglo-brillos.html","masglo-ojo-de-gato.html","masglo-tapa-azul.html","masglo-tapa-negra.html","monomeros/monomeros.html","ojo-de-gato-canm.html","ojo-de-gato-chics-fashion.html","ojo-de-gato-cloe.html","ojo-de-gato-latin.html","ojo-de-gato-muna.html","ojo-de-gato-queenigth.html","pinceles/index.html","polvos-acrilicos/polvos-acrilicos.html","polygel/polygel.html","preparadores/nivelador-ph.html","preparadores/primer.html","preparadores/protein-bond.html","reflectivos-muna.html","removedores/removedor-gel.html","removedores/removedor-liquido.html","removedores/removedores.html","satin-nail-muna.html","saturado-gel-muna.html","semi-queenight/bases-traslucidas.html","shell-muna.html","tips y press on/index.html","top-coat.html","top-matte.html","vitral-queenigth.html"];
const label=p=>p.replace(/\.html$/,'').replace(/\/index$/,'').replace(/\//g,' · ').replace(/-/g,' ').toUpperCase();
const money=v=>new Intl.NumberFormat('es-CO',{style:'currency',currency:'COP',maximumFractionDigits:0}).format(v);
async function request(path,{token,method='GET',body,headers={}}={}){const h={apikey:key,...headers};if(token)h.Authorization='Bearer '+token;if(body&&!(body instanceof Blob)){h['Content-Type']='application/json';body=JSON.stringify(body)}const r=await fetch(api+path,{method,headers:h,body,cache:'no-store',signal:AbortSignal.timeout(25000)});const t=await r.text();let data;try{data=JSON.parse(t)}catch{data=t}if(!r.ok)throw Object.assign(Error(data?.message||data?.msg||data?.error_description||data?.error||('HTTP '+r.status)),{status:r.status});return data}
const media=path=>api+'/storage/v1/object/public/'+bucket+'/'+path.split('/').map(encodeURIComponent).join('/');
let invPromise;function inventory(){return invPromise??=(fetch(new URL('inventario.json',root),{cache:'no-store',signal:AbortSignal.timeout(25000)}).then(r=>{if(!r.ok)throw Error('Inventario no disponible');return r.json()}).then(d=>{if(!d.productos||typeof d.productos!=='object')throw Error('Inventario inválido');return d.productos}).catch(e=>{invPromise=null;throw e}))}

/* Preserve the admin's pastel setting even in legacy/native product cards. */
const bellaPhotoPrefs=new Map();let bellaPhotoObserver=null,bellaPhotoScheduled=false;
function registerPhotoPrefs(list){
 if(/(?:^|\/)admin-catalogo\.html$/i.test(location.pathname))return;
 for(const r of list)if(r.image_path)bellaPhotoPrefs.set(media(r.image_path),r.pastel!==false);
 if(!bellaPhotoObserver){const style=document.createElement('style');style.textContent='.bella-admin-pastel{background:#FCDCE5!important;background-image:none!important}.bella-admin-pastel>img,.bella-admin-pastel img.bella-admin-photo{background:transparent!important;background-image:none!important}img.bella-admin-pastel{background:#FCDCE5!important}';document.head.append(style);
 bellaPhotoObserver=new MutationObserver(schedulePhotoPrefs);bellaPhotoObserver.observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['src','srcset']});}
 schedulePhotoPrefs();
}
function schedulePhotoPrefs(){if(bellaPhotoScheduled)return;bellaPhotoScheduled=true;requestAnimationFrame(()=>{bellaPhotoScheduled=false;for(const im of document.images){const src=im.src,matched=bellaPhotoPrefs.get(src)===true;const old=im._bellaPastelWrap;const wrap=im.closest('.producto-imagen-wrap,.producto-img,.product-image,.visual,.imagen,.ver-foto,.bs-photo,.bs-chart-photo,.bs-zoom-area,.visor-area,.foto-item,.producto-imagen,.product-photo,.imagen-producto,.foto-producto,.imagen-wrap')||im;if(old&&(!matched||old!==wrap)){old.classList.remove('bella-admin-pastel');im.classList.remove('bella-admin-photo');im._bellaPastelWrap=null}if(matched){wrap.classList.add('bella-admin-pastel');im.classList.add('bella-admin-photo');im._bellaPastelWrap=wrap}}})}

async function rows(category,token){let all=[];for(let off=0;;off+=500){let q=new URLSearchParams({select:'*',order:'id.asc',limit:'500',offset:String(off)});if(category)q.set('category','eq.'+category);if(!token)q.set('published','eq.true');const a=await request('/rest/v1/bs_catalog_media?'+q,{token});if(!Array.isArray(a))throw Error('Catálogo inválido');all.push(...a);if(a.length<500){if(!token){try{await visibilityLoad();all=all.filter(r=>!visibilityOff(rowKey(r)))}catch(e){console.warn('Visibilidad no disponible',e)}registerPhotoPrefs(all);}return all;}}}
function el(t,cls,txt){const e=document.createElement(t);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e}
const norm=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase().trim();
function originalURL(path){try{const u=new URL(path,root);return u.origin===root.origin&&u.pathname.startsWith(root.pathname)?decodeURIComponent(u.pathname):''}catch{return ''}}
const filterLabels={ml:'Presentación',cat:'Categoría',tipo:'Tipo',forma:'Forma',color:'Color',filtro:'Tipo de producto',conexion:'Conexión',watts:'Potencia',rpm:'RPM','tipo-lampara':'Tipo de lámpara',herramienta:'Tipo de herramienta'};
const allFilter=v=>/^(todos?|todas?|all|menor|mayor)$/i.test(String(v));
const filterCache=new Map();
function scanFilters(doc,source='',page=''){
 const groups=new Map();function add(k,v,t){if(!filterLabels[k]||!v||allFilter(v)||k==='forma'&&v==='color')return;if(!groups.has(k))groups.set(k,new Map());groups.get(k).set(String(v),String(t).trim()||String(v))}
 for(const b of doc.querySelectorAll('button')){for(const k of ['ml','cat','tipo','forma','color','filtro'])if(b.dataset[k])add(k,b.dataset[k],b.textContent);const m=b.getAttribute('onclick')?.match(/filtrarProductos\(['"]([^'"]+)['"]/);if(m)add('cat',m[1],b.textContent)}
 for(const s of doc.querySelectorAll('select[id]'))if(['conexion','watts','rpm','tipo-lampara'].includes(s.id))for(const o of s.options)add(s.id,o.value,o.textContent);
 if(page==='herramientas/index.html'){const i=source.indexOf('const HERRAMIENTAS = ['),e=source.indexOf('\n];',i);if(i>=0&&e>i){try{for(const x of JSON.parse(source.slice(i+'const HERRAMIENTAS = '.length,e+2)))if(x.tipo)add('herramienta',x.tipo,x.tipo)}catch{}}}
 return [...groups].map(([key,m])=>({key,label:filterLabels[key],options:[...m].map(([value,label])=>({value,label})),required:['ml','cat','tipo','filtro','herramienta','forma'].includes(key)}))
}
async function categoryFilters(page){if(!categories.includes(page))return [];if(!filterCache.has(page))filterCache.set(page,fetch(new URL(categoryPages[page]||page,root),{cache:'no-cache',signal:AbortSignal.timeout(15000)}).then(r=>{if(!r.ok)throw Error('No se pudieron consultar los filtros');return r.text()}).then(s=>scanFilters(new DOMParser().parseFromString(s,'text/html'),s,page)).catch(e=>{filterCache.delete(page);throw e}));return filterCache.get(page)}
function suggestedFilter(g,title){const n=norm(title).replace(/[^A-Z0-9]/g,'');if(g.key==='ml'){const m=String(title).match(/\b(\d+(?:[.,]\d+)?)\s*ML\b/i);if(m&&g.options.some(o=>o.value===m[1]))return m[1]}const matches=g.options.filter(o=>{const v=norm(o.label).replace(/[^A-Z0-9]/g,'');return v.length>=4&&n.includes(v)});return matches.length===1?matches[0].value:''}
const htmlSafe=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const lookupNorm=s=>norm(s).replace(/[^A-Z0-9]+/g,' ').trim();
const volume=s=>String(s||'').match(/\b(\d+(?:[.,]\d+)?)\s*(ML|GR|G|PCS)\b/i)?.slice(1).join('').toUpperCase()||'';
const lookupCache=new Map();
async function categoryImages(page){
 if(!categories.includes(page))return [];
 if(!lookupCache.has(page))lookupCache.set(page,fetch(new URL(categoryPages[page]||page,root),{cache:'no-cache',signal:AbortSignal.timeout(15000)}).then(r=>{if(!r.ok)throw Error('No se pudo consultar el catálogo');return r.text()}).then(source=>{
 const doc=new DOMParser().parseFromString(source,'text/html'),base=new URL(doc.querySelector('base')?.getAttribute('href')||'.',new URL(categoryPages[page]||page,root)),items=[];
 function add(code,ref,title,src){if(!src||!ref&&!code)return;try{const u=new URL(src,base);if(u.origin!==root.origin||!u.pathname.startsWith(root.pathname))return;const path=u.pathname.slice(root.pathname.length);if(!path||/logo|placeholder|sin.imagen/i.test(path))return;items.push({code:String(code||''),ref:String(ref||''),title:String(title||''),path})}catch{}}
 for(const card of doc.querySelectorAll('article[data-codigo-odoo],article[data-ref],.producto-card[data-ref],article[data-codigo]')){
 const img=card.querySelector('.producto-imagen-wrap img,.product-image img,.producto-img img,img.producto-imagen,.visual img');if(!img)continue;
 const code=card.dataset.codigoOdoo||card.dataset.codigo||'',ref=card.dataset.ref||card.querySelector('.producto-ref,h3,h2')?.textContent||'',title=[card.querySelector('.producto-tipo,.tipo,.brand')?.textContent,ref,img.alt].filter(Boolean).join(' ');
 add(code,ref,title,img.getAttribute('src'))
 }
 // Explicit JSON arrays in tools and electrical pages; never execute downloaded scripts.
 for(const name of ['equipos','HERRAMIENTAS']){const re=new RegExp('const\\s+'+name+'\\s*=\\s*(\\[[\\s\\S]*?\\n\\]);');const m=source.match(re);if(!m)continue;try{for(const x of JSON.parse(m[1]))if(x.imagen&&!x.colores?.length&&!x.variantes?.length)add(x.codigo,x.referencia||x.nombre,x.nombre,x.imagen)}catch{}}
 const counts=new Map();for(const x of items)counts.set(x.path,(counts.get(x.path)||0)+1);
 return items.map(x=>({...x,shared:counts.get(x.path)>1}))
 }).catch(e=>{lookupCache.delete(page);throw e}));
 return lookupCache.get(page)
}
function matchImages(items,code,p){
 const ids=[code,p?.codigo,p?.codigo_barras,p?.referencia_interna,p?.codigo_original_odoo].filter(Boolean).map(lookupNorm);
 const name=lookupNorm(p?.nombre),vol=volume(p?.nombre);
 const exact=items.filter(x=>x.code&&ids.includes(lookupNorm(x.code)));
 if(exact.length)return exact;
 return items.filter(x=>{
 const ref=lookupNorm(x.ref).replace(/^REF(?:ERENCIA)?\s+/,'');if(ref.length<4||/^\d+$/.test(ref))return false;
 const v=volume(x.title);if(vol&&v&&vol!==v)return false;
 return (' '+name+' ').includes(' '+ref+' ')&&(!vol||v===vol);
 })
}

/* Confirmación global: se muestra solamente cuando aumenta el carrito guardado. */
(()=>{
 if(window.BellaCartConfirmation||/(?:^|\/)(?:carrito|admin-catalogo)\.html$/i.test(location.pathname))return;
 const key='bellaShopCarrito',proto=Storage.prototype,original=proto.setItem,read=proto.getItem;
 let store;try{store=window.localStorage}catch{return}
 function units(raw){try{const a=JSON.parse(raw||'[]');return Array.isArray(a)?a.reduce((n,p)=>n+Math.max(0,Math.floor(Number(p.cantidad)||0)),0):0}catch{return 0}}
 let timer=0,toast=null,message=null,close=null,link=null;
 function show(n){
  if(!document.body)return;
  if(!toast){
   const style=document.createElement('style');
   style.textContent='.bella-cart-confirm{position:fixed;left:50%;bottom:calc(20px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);width:max-content;max-width:calc(100vw - 28px);box-sizing:border-box;display:flex;align-items:center;gap:11px;padding:12px 14px;border:1px solid #edcbd8;border-radius:18px;background:#fff9fb;color:#593744;box-shadow:0 10px 35px #40233335;z-index:2147483000;font:600 14px/1.35 system-ui,sans-serif}.bella-cart-confirm[hidden]{display:none!important}.bella-cart-check{display:grid;place-items:center;flex:none;width:32px;height:32px;border-radius:50%;background:#e4f3e9;color:#287447;font-size:20px;font-weight:800}.bella-cart-confirm a{color:#a5446c;font-weight:750;font-size:12px;text-decoration:underline;white-space:nowrap}.bella-cart-confirm button{border:0;background:none;color:#906677;font-size:23px;line-height:1;cursor:pointer;padding:3px;flex:none}.bella-cart-confirm span[role=status]{max-width:240px}.bella-cart-confirm button:focus-visible,.bella-cart-confirm a:focus-visible{outline:2px solid #d94a79;outline-offset:3px}@media(max-width:450px){.bella-cart-confirm{width:calc(100vw - 28px);gap:8px;padding:11px}.bella-cart-confirm span[role=status]{flex:1;font-size:13px}.bella-cart-check{width:28px;height:28px}.bella-cart-confirm a{font-size:11px}}';
   document.head.append(style);toast=document.createElement('div');toast.className='bella-cart-confirm';toast.hidden=true;
   const check=document.createElement('span');check.className='bella-cart-check';check.textContent='✓';check.setAttribute('aria-hidden','true');
   message=document.createElement('span');message.setAttribute('role','status');message.setAttribute('aria-live','polite');message.setAttribute('aria-atomic','true');
   link=document.createElement('a');link.href=new URL('carrito.html',root).href;link.textContent='Ver carrito';
   close=document.createElement('button');close.type='button';close.textContent='×';close.setAttribute('aria-label','Cerrar confirmación');close.onclick=()=>{toast.hidden=true;clearTimeout(timer)};
   toast.append(check,message,link,close);document.body.append(toast);
   toast.addEventListener('focusin',()=>clearTimeout(timer));toast.addEventListener('focusout',e=>{if(!toast.contains(e.relatedTarget)){clearTimeout(timer);timer=setTimeout(()=>{toast.hidden=true},3500)}});
  }
  toast.hidden=false;message.textContent=n===1?'¡Producto agregado al carrito!':'¡'+n+' unidades agregadas al carrito!';
  clearTimeout(timer);timer=setTimeout(()=>{if(!toast.contains(document.activeElement))toast.hidden=true},3500);
  // Evitar dos avisos de éxito superpuestos; no tocar alertas de error o stock.
  queueMicrotask(()=>{for(const t of document.querySelectorAll('.toast-carrito.visible,#toast.mostrar')){if(/agregad[oa]s?/i.test(t.textContent)&&!/no se|no pud|error|l[ií]mite/i.test(t.textContent)){t.classList.remove('visible','mostrar')}}});
 }
 function notifySetItem(k,v){
   if(this!==store||String(k)!==key)return original.apply(this,arguments);
   let before=0;try{before=units(read.call(this,key))}catch{}
   const result=original.apply(this,arguments);
   try{const delta=units(read.call(this,key))-before;if(delta>0)show(delta)}catch{}
   return result;
 }
 try{proto.setItem=notifySetItem;window.BellaCartConfirmation=true}catch{}
})();


/* Estado comercial independiente del inventario y de las fotografías. */
const visibilityTable='/rest/v1/bs_catalog_visibility';
let visibilityStates=new Map(),visibilityPromise=null;
async function visibilityLoad(token,force=false){
 if(!token&&!force&&visibilityPromise)return visibilityPromise;
 const work=(async()=>{const map=new Map();for(let offset=0;;offset+=500){const q=new URLSearchParams({select:'*',order:'item_key.asc',limit:'500',offset:String(offset)});const a=await request(visibilityTable+'?'+q,{token});if(!Array.isArray(a))throw Error('Estados de productos inválidos');for(const r of a)map.set(r.item_key,r);if(a.length<500)break;}visibilityStates=map;return map;})();
 if(!token)visibilityPromise=work.catch(e=>{visibilityPromise=null;throw e});return token?work:visibilityPromise;
}
const visibilityKey=(...parts)=>JSON.stringify(parts.map(x=>String(x??'')));
const nativeCode=x=>String(x.codigo||x.lookupRef||x.ref||'');
const nativeIdentity=x=>[nativeCode(x),x.uid||x.nombre||'',x.color||''];
const nativeVariant=v=>String(v.id||v.color||v.nombre||'');
const nativeKey=(page,x,v)=>visibilityKey('native',page,...nativeIdentity(x),v?nativeVariant(v):'');
const rowKey=r=>visibilityKey('media',r.id);
const visibilityOff=k=>visibilityStates.get(k)?.disabled===true;
function nativeEntries(page,items){
 const out=[];for(const x of items){const variants=x.variantes||x.colores||[],title=x.nombre||x.ref||nativeCode(x),base={category:page,code:nativeCode(x),title,variant:x.color||'',image:x.imagen||x.imagenes?.[0]||variants[0]?.imagen||'',type:x.tipo||x.categoria||''};const parent=nativeKey(page,x);out.push({...base,item_key:parent,parent:'',group:variants.length>0});for(const v of variants)out.push({...base,item_key:nativeKey(page,x,v),parent,variant:v.color||v.nombre||v.id,image:v.imagen||base.image,group:false});}return out;
}
function filterNative(page,items){
 return items.flatMap(x=>{if(visibilityOff(nativeKey(page,x)))return [];const key=Array.isArray(x.variantes)&&x.variantes.length?'variantes':Array.isArray(x.colores)&&x.colores.length?'colores':'';if(!key)return [x];const variants=x[key].filter(v=>!visibilityOff(nativeKey(page,x,v)));if(!variants.length)return [];if(variants.length===x[key].length)return [x];const copy={...x,[key]:variants};if(x.imagen)copy.imagen=variants[0].imagen||x.imagen;return [copy];});
}
const nativePages={'herramientas/index.html':'HERRAMIENTAS','electricos/electricos.html':'equipos','pinceles/index.html':'CATALOGO'};
function readNativeSource(source,name){
 const m=source.match(new RegExp('const\\s+'+name+'\\s*=\\s*(\\[[\\s\\S]*?\\n\\]);'));if(!m)throw Error('No se encontró el listado original');
 let raw=m[1];if(name==='CATALOGO')raw=raw.replace(/'([^'\\]*(?:\\.[^'\\]*)*)'/g,(_,s)=>JSON.stringify(s.replace(/\\'/g,"'"))).replace(/([{,]\s*)([A-Za-z_$][\w$]*)(\s*:)/g,'$1"$2"$3').replace(/,\s*([}\]])/g,'$1');
 return JSON.parse(raw);
}
async function nativeCatalog(page){if(!nativePages[page])return [];const r=await fetch(new URL(page,root),{cache:'no-store',signal:AbortSignal.timeout(20000)});if(!r.ok)throw Error('No se pudo consultar '+page);return nativeEntries(page,readNativeSource(await r.text(),nativePages[page])).map(x=>({...x,image:x.image?new URL(x.image,new URL(page,root)).href:''}));}
function mediaEntry(r){return {item_key:rowKey(r),category:r.category,code:r.code,title:r.filter_values?.multi_name||r.title,variant:r.filter_values?.multi_tone||r.variant||r.reference||'',image:media(r.image_path),group:false,parent:'',type:r.published?'Publicado':'Imagen no publicada'};}
async function visibilitySave(item,disabled,token){const {item_key,category,code,title,variant}=item;const a=await request(visibilityTable+'?on_conflict=item_key',{token,method:'POST',body:{item_key,category,code,title,variant,disabled,updated_at:new Date().toISOString()},headers:{Prefer:'resolution=merge-duplicates,return=representation'}});if(!Array.isArray(a)||a.length!==1||a[0].item_key!==item_key||a[0].disabled!==disabled)throw Error('No se confirmó el estado');visibilityStates.set(item_key,a[0]);return a[0];}

window.BellaCatalog={visibilityLoad,visibilitySave,visibilityOff,nativeKey,nativeEntries,nativeCatalog,nativePages,filterNative,mediaEntry,rowKey,categoryPages,root,api,key,bucket,admin,categories,label,money,request,media,inventory,rows,el,norm,originalURL,scanFilters,categoryFilters,suggestedFilter,htmlSafe,allFilter,categoryImages,matchImages};
})();