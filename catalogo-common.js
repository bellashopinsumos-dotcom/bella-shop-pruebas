(()=>{'use strict';
const root=new URL('.',document.currentScript.src), api='https://xpnfdyfnaromfwkontid.supabase.co', key='sb_publishable_rDPaAHVm_DuCL7FBvQZ12Q_B24XlTcl', bucket='bellashop-catalogo', admin='af355592-ca3b-44a3-8866-a14e2d7f51f2';
const categoryPages={"chics-fashion-tradicional-categorias.html":"tradicional-chics-fashion/index.html","chics-fashion-tradicional.html":"tradicional-chics-fashion/carta-de-colores/index.html","chics-fashion-tradicional-bases.html":"tradicional-chics-fashion/bases/index.html","chics-fashion-tradicional-brillos.html":"tradicional-chics-fashion/brillos/index.html"};
const categories=["base-coat.html","base-rubber-color.html","base-rubber-transparente.html","bases-queenigth.html","bases-traslucidas-canm.html","bases-traslucidas-chics-fashion.html","bases-traslucidas-cloe.html","bases-traslucidas-latin.html","bases-traslucidas-muna.html","bases-traslucidas-munabb7ml.html","blooming-canm.html","brescia-bases.html","brescia-brillos.html","brescia-esmaltes.html","builder gel/index.html","carta-colores-canm.html","carta-colores-chics-fashion.html","carta-colores-cloe.html","carta-colores-latin.html","carta-colores-muna12ml.html","carta-colores-munabb7ml.html","carta-colores-queenigth.html","chics-fashion-tradicional.html","chics-fashion-tradicional-bases.html","chics-fashion-tradicional-brillos.html","craquelados-muna.html","electricos/electricos.html","esmaltes-ilu/base-rubber-force.html","esmaltes-ilu/color-nail-gel.html","esmaltes-ilu/ojo-de-gato.html","esmaltes-ilu/preparadores-bases.html","esmaltes-ilu/tonos-ilu.html","fluorescente-muna.html","gel de construccion/index.html","gel solido/index.html","gel-nail-art/gel-metalizado.html","gel-nail-art/gel-relieve.html","gel-nail-art/gel-saturacion.html","gel-nail-art/gel-solido.html","gel-nail-art/painting-gel.html","gel-nail-art/spider-gel.html","herramientas/index.html","jelly-muna.html","liquido-moldeador.html","liquidos.html","macarron-muna.html","masglo-bases.html","masglo-brillos.html","masglo-ojo-de-gato.html","masglo-tapa-azul.html","masglo-tapa-negra.html","monomeros/monomeros.html","ojo-de-gato-canm.html","ojo-de-gato-chics-fashion.html","ojo-de-gato-cloe.html","ojo-de-gato-latin.html","ojo-de-gato-muna.html","ojo-de-gato-queenigth.html","pinceles/index.html","polvos-acrilicos/polvos-acrilicos.html","polygel/polygel.html","preparadores/nivelador-ph.html","preparadores/primer.html","preparadores/protein-bond.html","reflectivos-muna.html","removedores/removedor-gel.html","removedores/removedor-liquido.html","removedores/removedores.html","satin-nail-muna.html","saturado-gel-muna.html","semi-queenight/bases-traslucidas.html","shell-muna.html","tips y press on/index.html","top-coat.html","top-matte.html","vitral-queenigth.html","spa.html","pestanas.html","cejas.html","decoracion.html","limas.html","depilacion.html","varios.html","promociones.html"];
const categoryNamesExtra={"spa.html":"SPA","pestanas.html":"Pestañas","cejas.html":"Cejas","decoracion.html":"Decoración","limas.html":"Limas","depilacion.html":"Depilación","varios.html":"Varios","promociones.html":"Promociones"};
const label=p=>categoryNamesExtra[p]||p.replace(/\.html$/,'').replace(/\/index$/,'').replace(/\//g,' · ').replace(/-/g,' ').toUpperCase();
const money=v=>new Intl.NumberFormat('es-CO',{style:'currency',currency:'COP',maximumFractionDigits:0}).format(v);
async function request(path,{token,method='GET',body,headers={}}={}){const h={apikey:key,...headers};if(token)h.Authorization='Bearer '+token;if(body&&!(body instanceof Blob)){h['Content-Type']='application/json';body=JSON.stringify(body)}const r=await fetch(api+path,{method,headers:h,body,cache:'no-store',signal:AbortSignal.timeout(25000)});const t=await r.text();let data;try{data=JSON.parse(t)}catch{data=t}if(!r.ok)throw Object.assign(Error(data?.message||data?.msg||data?.error_description||data?.error||('HTTP '+r.status)),{status:r.status});return data}
const media=path=>typeof path==='string'&&path.startsWith(root.href)&&originalURL(path)?path:api+'/storage/v1/object/public/'+bucket+'/'+path.split('/').map(encodeURIComponent).join('/');
let invPromise;function inventory(){return invPromise??=(fetch(new URL('inventario.json',root),{cache:'no-store',signal:AbortSignal.timeout(25000)}).then(r=>{if(!r.ok)throw Error('Inventario no disponible');return r.json()}).then(d=>{if(!d.productos||typeof d.productos!=='object')throw Error('Inventario inválido');return d.productos}).catch(e=>{invPromise=null;throw e}))}


/* Find the visible product inside a transparent or plain-background photograph.
   Check the whole perimeter before trimming; leave complex photographs untouched. */
function productBounds(im){
 const w=im.naturalWidth||im.width,h=im.naturalHeight||im.height;if(!w||!h)return null;
 const s=Math.min(1,420/Math.max(w,h)),cw=Math.max(1,Math.round(w*s)),ch=Math.max(1,Math.round(h*s));
 const c=document.createElement('canvas');c.width=cw;c.height=ch;const ctx=c.getContext('2d',{willReadFrequently:true});if(!ctx)return null;
 ctx.drawImage(im,0,0,cw,ch);let data;try{data=ctx.getImageData(0,0,cw,ch).data}catch{return null}
 const pixel=(x,y)=>{const i=(y*cw+x)*4;return [data[i],data[i+1],data[i+2],data[i+3]]};
 const boundary=[];for(let i=0;i<=12;i++){const x=Math.round((cw-1)*i/12),y=Math.round((ch-1)*i/12);boundary.push(pixel(x,0),pixel(x,ch-1),pixel(0,y),pixel(cw-1,y))}
 const transparent=boundary.every(p=>p[3]<28),background=[0,1,2].map(k=>boundary.map(p=>p[k]).sort((a,b)=>a-b)[Math.floor(boundary.length/2)]);
 const difference=p=>Math.max(...background.map((v,i)=>Math.abs(p[i]-v)));
 if(!transparent&&!boundary.every(p=>p[3]>245&&difference(p)<22))return null;
 let x0=cw,y0=ch,x1=-1,y1=-1,count=0;
 for(let y=0;y<ch;y++)for(let x=0;x<cw;x++){const i=(y*cw+x)*4,alpha=data[i+3];if(transparent?alpha<22:alpha<22||Math.max(Math.abs(data[i]-background[0]),Math.abs(data[i+1]-background[1]),Math.abs(data[i+2]-background[2]))<19)continue;x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y);count++}
 if(count<30||x1<x0||y1<y0)return null;
 // Keep a margin of the original pixels for pale edges and gentle antialiasing.
 const pad=Math.max(2,Math.ceil(Math.max(x1-x0,y1-y0)*.035));x0=Math.max(0,x0-pad);y0=Math.max(0,y0-pad);x1=Math.min(cw,x1+pad+1);y1=Math.min(ch,y1+pad+1);
 return {x:x0*w/cw,y:y0*h/ch,w:(x1-x0)*w/cw,h:(y1-y0)*h/ch};
}

/* Preserve the admin's pastel setting even in legacy/native product cards. */
const bellaPhotoPrefs=new Map();let bellaPhotoObserver=null,bellaPhotoScheduled=false;
function registerPhotoPrefs(list){
 if(/(?:^|\/)admin-catalogo\.html$/i.test(location.pathname))return;
 for(const r of list)if(r.image_path)bellaPhotoPrefs.set(media(r.image_path),r.pastel!==false);
 if(!bellaPhotoObserver){const style=document.createElement('style');style.textContent='img.bella-admin-format:not(.bs-dialog img):not(.bs-mobile-viewer img):not(.bs-zoom-area img):not(.visor-area img){aspect-ratio:4/3!important;object-fit:contain!important;object-position:center!important}.bella-admin-pastel{background:#FCDCE5!important;background-image:none!important}.bella-admin-pastel>img,.bella-admin-pastel img.bella-admin-photo{background:transparent!important;background-image:none!important}img.bella-admin-pastel{background:#FCDCE5!important}';document.head.append(style);
 bellaPhotoObserver=new MutationObserver(schedulePhotoPrefs);bellaPhotoObserver.observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['src','srcset']});}
 schedulePhotoPrefs();
}
function schedulePhotoPrefs(){if(bellaPhotoScheduled)return;bellaPhotoScheduled=true;requestAnimationFrame(()=>{bellaPhotoScheduled=false;for(const im of document.images){const src=im.src,matched=bellaPhotoPrefs.get(src)===true;im.classList.toggle('bella-admin-format',bellaPhotoPrefs.has(src));const old=im._bellaPastelWrap;const wrap=im.closest('.producto-imagen-wrap,.producto-img,.product-image,.visual,.imagen,.ver-foto,.bs-photo,.bs-chart-photo,.bs-zoom-area,.visor-area,.foto-item,.producto-imagen,.product-photo,.imagen-producto,.foto-producto,.imagen-wrap')||im;if(old&&(!matched||old!==wrap)){old.classList.remove('bella-admin-pastel');im.classList.remove('bella-admin-photo');im._bellaPastelWrap=null}if(matched){wrap.classList.add('bella-admin-pastel');im.classList.add('bella-admin-photo');im._bellaPastelWrap=wrap}}})}

async function rows(category,token){let all=[];for(let off=0;;off+=500){let q=new URLSearchParams({select:'*',order:'id.asc',limit:'500',offset:String(off)});if(category)q.set('category','eq.'+category);if(!token)q.set('published','eq.true');const a=await request('/rest/v1/bs_catalog_media?'+q,{token});if(!Array.isArray(a))throw Error('Catálogo inválido');all.push(...a.map(r=>r.category==='spa.html'&&r.filter_values?.tipo==='sal'?{...r,filter_values:{...r.filter_values,tipo:'exfoliantes'}}:r.category==='electricos/electricos.html'&&r.filter_values?.cat==='puntas-drill'?{...r,filter_values:{...r.filter_values,cat:'otros',complemento:'puntas-drill'}}:r));if(a.length<500){if(!token){try{await visibilityLoad();await window.BellaProductVisibility?.ready;all=all.filter(r=>!visibilityOff(rowKey(r))&&!visibilityOff(mediaGroupKey(r))&&!window.BellaProductVisibility?.isHidden(r.code))}catch(e){console.warn('Visibilidad no disponible',e)}if(category)all.push(...transferredRows(category,all));registerPhotoPrefs(all);}return all;}}}
function el(t,cls,txt){const e=document.createElement(t);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e}
const norm=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase().trim();
function originalURL(path){try{const u=new URL(path,root);return u.origin===root.origin&&u.pathname.startsWith(root.pathname)?decodeURIComponent(u.pathname):''}catch{return ''}}
const filterLabels={ml:'Presentación',cat:'Tipo de categoría',complemento:'Tipo de complemento',tipo:'Tipo de producto',zona:'Zona de uso',uso:'Uso del esmalte',forma:'Forma',color:'Color',filtro:'Tipo de producto',conexion:'Conexión',watts:'Potencia',rpm:'RPM','tipo-lampara':'Tipo de lámpara',herramienta:'Tipo de herramienta'};
const allFilter=v=>/^(todos?|todas?|all|menor|mayor)$/i.test(String(v));
const filterCache=new Map();
function scanFilters(doc,source='',page=''){
 const groups=new Map();function add(k,v,t){if(!filterLabels[k]||!v||allFilter(v)||k==='forma'&&v==='color')return;if(!groups.has(k))groups.set(k,new Map());groups.get(k).set(String(v),String(t).trim()||String(v))}
 for(const b of doc.querySelectorAll('button')){for(const k of ['ml','cat','tipo','forma','color','filtro','zona','uso','complemento'])if(b.dataset[k])add(k,b.dataset[k],b.textContent);const m=b.getAttribute('onclick')?.match(/filtrarProductos\(['"]([^'"]+)['"]/);if(m)add('cat',m[1],b.textContent)}
 for(const s of doc.querySelectorAll('select[id]'))if(['conexion','watts','rpm','tipo-lampara'].includes(s.id))for(const o of s.options)add(s.id,o.value,o.textContent);
 if(page==='herramientas/index.html'){try{const m=source.match(/const ORDEN_FILTROS\s*=\s*(\[[^\]]+\])/);for(const tipo of JSON.parse(m?.[1]||'[]'))add('herramienta',tipo,tipo)}catch{}const i=source.indexOf('const HERRAMIENTAS = ['),e=source.indexOf('\n];',i);if(i>=0&&e>i){try{for(const x of JSON.parse(source.slice(i+'const HERRAMIENTAS = '.length,e+2)))if(x.tipo)add('herramienta',x.tipo,x.tipo)}catch{}}}
 return [...groups].map(([key,m])=>({key,label:filterLabels[key],options:[...m].map(([value,label])=>({value,label})),required:['ml','cat','tipo','filtro','herramienta','forma'].includes(key)}))
}
const instantFilterRegistry={"limas.html":{"tipo":{"esponja":"Lima Sponge","carton":"Lima de cartón","gramaje":"Lima de gramaje"}},"spa.html":{"tipo":{"bombas":"Bombas","jelly":"Jelly Spa","hidratantes":"Hidratantes","exfoliantes":"Exfoliantes","aceites":"Aceites","talco-espuma":"Talco y espuma"}},"herramientas/index.html":{"herramienta":["Cortacutículas","Cortaúñas","Guillotinas","Repujadores","Pushers","Kits de herramientas","Tijeras","Pinzas","Exploradores","Gubias","Corta piedras","Curetas","Bisturís","Uñas enterradas","Limas metálicas","Cepillos","Raspacallos","Palos de naranjo","Espátulas","Reglas y medidores","Aceites para herramientas","Protectores","Paletas mezcladoras","Bandejas","Imanes"]},"electricos/electricos.html":{"cat":{"lamparas":"LÁMPARAS","drills":"DRILLS","extractores":"EXTRACTORES","raspacallos":"RASPACALLOS","tinas":"TINAS","otros":"COMPLEMENTOS"},"complemento":{"puntas-drill":"Puntas de drill","repuestos-raspacallos":"Repuestos raspacallos","cargadores":"Cargadores","lapiz-drill":"Lápiz drill"},"tipo-lampara":{"semipermanente":"Lámparas para semipermanente","press":"Lámparas para press","luz":"Lámparas de luz"},"conexion":{"inalambrica":"Inalámbrica","no-inalambrica":"No inalámbrica"},"watts":{"60":"60W","100":"100W","108":"108W","120":"120W","168":"168W","240":"240W","sin-dato":"Potencia no especificada"},"rpm":{"4000":"4.000 RPM","4500":"4.500 RPM","35000":"35.000 RPM","45000":"45.000 RPM","50000":"50.000 RPM","sin-dato":"RPM no especificadas"}},"pinceles/index.html":{"filtro":{"punzones":"PUNZONES","goma":"GOMA","lengua-de-gato":"LENGUA DE GATO","liner":"LINER","acrilico":"ACRÍLICO","pata-de-cabra":"PATA DE CABRA","angular":"ANGULAR","difuminar":"DIFUMINAR","plano":"PLANO"}},"tips y press on/index.html":{"tipo":{"tips":"Tips","press":"Press On","pega-press":"Pega Press"},"forma":{"almendrada":"Almendradas","cuadrada":"Cuadradas","coffin":"Coffin","sonrisa":"Tipo sonrisa","curvatura-c":"Curvatura C"},"color":{"pink":"Pink","nude":"Nude","brown":"Brown"}},"removedores/removedores.html":{"zona":{"esmalte":"ESMALTE","cuticula":"CUTÍCULA","callos":"CALLOS"},"uso":{"tradicional":"TRADICIONAL","semipermanente":"SEMIPERMANENTE"},"tipo":{"gel":"GEL","liquido":"LÍQUIDO","crema":"CREMA"}},"polygel/polygel.html":{"cat":{"polygel":"POLYGEL","moldes":"MOLDES","liquido-moldeador":"LÍQUIDO MOLDEADOR"}},"bases-traslucidas-canm.html":{"ml":{"8":"8 ml","15":"15 ml"}}};
function instantFilters(page){const entry=instantFilterRegistry[page];return entry?Object.entries(entry).map(([key,values])=>({key,label:filterLabels[key],required:['ml','cat','tipo','filtro','herramienta','forma'].includes(key),options:(Array.isArray(values)?values.map(v=>[v,v]):Object.entries(values)).map(([value,label])=>({value,label}))})):null}
async function categoryFilters(page){if(!categories.includes(page))return [];const immediate=instantFilters(page);if(immediate)return immediate;if(!filterCache.has(page))filterCache.set(page,fetch(new URL(categoryPages[page]||page,root),{cache:'no-cache',signal:AbortSignal.timeout(15000)}).then(r=>{if(!r.ok)throw Error('No se pudieron consultar los filtros');return r.text()}).then(s=>scanFilters(new DOMParser().parseFromString(s,'text/html'),s,page)).catch(e=>{filterCache.delete(page);throw e}));return filterCache.get(page)}
function spaType(title){const n=norm(title).replace(/[^A-Z0-9]+/g,' ');if(/\bSAL(?:ES)?\b/.test(n))return 'exfoliantes';if(/\bBOMBAS?\b|EFERVESCENTE/.test(n))return 'bombas';if(/TALCO|ESPUMA/.test(n))return 'talco-espuma';if(/EXFOL|ESFOL|SCRUB/.test(n))return 'exfoliantes';if(/ACEITE|CUTICLE OIL|BODY OIL/.test(n))return 'aceites';if(/HIDRAT|MANTEQUILLA|BUTTER|VEL[OA]\s?TERAPIA|CHOCO\s?TERAPIA|SMOOTHIE|CREMA CORPORAL/.test(n))return 'hidratantes';if(/JELLY|\bGEL SPA\b/.test(n))return 'jelly';return ''}
function limaType(title,explicit){const n=norm(title);if(/\b(?:ESPONJAS?|SPONGES?|NOR16186)\b/.test(n))return 'esponja';if(/\bCARTON\b/.test(n)||explicit==='carton')return 'carton';return 'gramaje'}
function suggestedFilter(g,title){if(g.key==='tipo'&&g.options.some(o=>o.value==='gramaje')&&g.options.some(o=>o.value==='esponja'))return limaType(title);if(g.key==='tipo'&&g.options.some(o=>o.value==='talco-espuma'))return spaType(title);const n=norm(title).replace(/[^A-Z0-9]/g,'');if(g.key==='ml'){const m=String(title).match(/\b(\d+(?:[.,]\d+)?)\s*ML\b/i);if(m&&g.options.some(o=>o.value===m[1]))return m[1]}const matches=g.options.filter(o=>{const v=norm(o.label).replace(/[^A-Z0-9]/g,'');return v.length>=4&&n.includes(v)});return matches.length===1?matches[0].value:''}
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
 add(code,ref,title,img.dataset.bsOriginalImage||img.getAttribute('src'))
 }
 // Queenigth genera sus tarjetas con JavaScript; el HTML por sí solo no las contiene.
 if(page==='carta-colores-queenigth.html'){
   for(const ref of readNativeSource(source,'referencias'))add('',ref,'Queenigth REF '+ref,'imagenes/queenigth-color-'+ref+'.png');
 }
 if(page==='vitral-queenigth.html'){
   for(const item of readNativeSource(source,'productosPagina'))add(item.codigo,item.ref,item.nombreOdoo,'imagenes/queenigth-vitral-'+item.ref+'.png');
 }
 // Explicit JSON arrays in tools and electrical pages; never execute downloaded scripts.
 for(const name of ['equipos','HERRAMIENTAS']){const re=new RegExp('const\\s+'+name+'\\s*=\\s*(\\[[\\s\\S]*?\\n\\]);');const m=source.match(re);if(!m)continue;try{for(const x of JSON.parse(m[1]))if(x.imagen&&!x.colores?.length&&!x.variantes?.length)add(x.codigo,x.referencia||x.nombre,x.nombre,x.imagen)}catch{}}
 const counts=new Map();for(const x of items)counts.set(x.path,(counts.get(x.path)||0)+1);
 return items.map(x=>({...x,shared:counts.get(x.path)>1}))
 }).catch(e=>{lookupCache.delete(page);throw e}));
 return lookupCache.get(page)
}
// Extraer el tono, no el código largo de inventario ni el volumen.
function queenTone(page,title){
 const n=lookupNorm(title);
 if(page==='vitral-queenigth.html')return n.match(/\bVITRAL\s*(?:REF\s*)?(\d{1,4})\b/)?.[1]||n.match(/\bREF\s*(\d{1,4})\b/)?.[1]||'';
 if(page==='carta-colores-queenigth.html')return n.match(/\bREF\s*(\d{1,4})\b/)?.[1]||n.match(/\bQN\s*(\d{1,4})\b/)?.[1]||String(title||'').match(/#\s*(\d{1,4})\b/)?.[1]||'';
 return '';
}
function matchImages(items,code,p){
 const ids=[code,p?.codigo,p?.codigo_barras,p?.referencia_interna,p?.codigo_original_odoo].filter(Boolean).map(lookupNorm);
 const name=lookupNorm(p?.nombre),vol=volume(p?.nombre);
 const exact=items.filter(x=>x.code&&ids.includes(lookupNorm(x.code)));
 if(exact.length)return exact;
 // Solo relacionar referencias numéricas con la línea Queen correcta.
 const queenName=/\b(QUEENIGTH|QUEENIGHT|QN)\b/.test(name)&&!/OJO DE GATO|CAT EYE|VITRAL|RUBBER|BASE/.test(name);
 if(queenName){
   const ref=queenTone('carta-colores-queenigth.html',p?.nombre);
   const matches=ref?items.filter(x=>/\bqueenigth-color-\d+\.png$/i.test(x.path)&&Number(x.ref)===Number(ref)):[];
   if(matches.length)return matches;
 }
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
function transferData(m){
 try{const d=JSON.parse(m?.variant||'{}').transfer;
 if(d&&categories.includes(m.category)&&categories.includes(d.from)&&d.from!==m.category&&d.code&&typeof d.image==='string'&&d.image.startsWith(root.href)&&originalURL(d.image)&&/^[a-f0-9-]{36}$/i.test(d.id))return d}catch{}
}
function transferredRows(page,list){
 const result=[];
 for(const m of visibilityStates.values()){
  if(m.category!==page)continue;
  const d=transferData(m);if(!d)continue;
  let key;try{const a=JSON.parse(m.item_key);if(a[0]!=='catalog-meta')continue;key=a[1]}catch{continue}
  if(visibilityStates.get(key)?.disabled||visibilityStates.get(inventoryKey(d.code))?.disabled||window.BellaProductVisibility?.isHidden(d.code))continue;
  if(list.some(r=>!r.original_image&&r.code===d.code&&!r.variant&&!r.filter_values?.multi_group))continue;
  result.push({id:d.id,category:page,code:d.code,reference:m.code,title:m.title,variant:'',published:true,pastel:d.pastel,image_path:d.photo||new URL(d.image).href,filter_values:{...metadataFilters(m),display_edited:true}});
 }
 return result
}
const visibilityOff=k=>visibilityStates.get(k)?.disabled===true||!!transferData(visibilityStates.get(visibilityKey('catalog-meta',k)));
function metadataFilters(row){try{const f=JSON.parse(row?.variant||'');const filters=f&&typeof f==='object'&&!Array.isArray(f)?f.filters||{}:{};return row?.category==='spa.html'&&filters.tipo==='sal'?{...filters,tipo:'exfoliantes'}:filters.cat==='puntas-drill'?{...filters,cat:'otros',complemento:'puntas-drill'}:filters}catch{return {}}}
function originalFilters(page,x){
 const f={};const put=(k,v)=>{if(v!==undefined&&v!==null&&v!==''&&(!Array.isArray(v)||v.length))f[k]=v};
 if(page==='herramientas/index.html')put('herramienta',x.tipo);
 else if(page==='electricos/electricos.html'){put('cat',x.categoria);put('complemento',x.complemento);put('conexion',x.conexion);put('watts',x.watts??'sin-dato');put('rpm',x.rpm??'sin-dato');put('tipo-lampara',x.tiposLampara||x.tipoLampara)}
 else if(page==='pinceles/index.html')put('filtro',x.categorias||x.categoria);
 else if(page==='tips y press on/index.html'){put('tipo',x.tipo);put('forma',x.forma);put('color',x.colores)}
 else if(page==='removedores/removedores.html'){put('tipo',x.tipo);put('zona',x.zonas||x.zona);put('uso',x.usos)}
 else {put('ml',x.ml);put('cat',x.categoria);put('tipo',x.tipo);put('forma',x.forma);put('filtro',x.filtro)}
 return f
}
function nativeEdit(page,key,x){
 const global=visibilityStates.get(visibilityKey('catalog-meta',visibilityKey('inventory',nativeCode(x)||x.codigoFijo||x.refs?.[0]||x.barcodes?.[0]||''))),direct=visibilityStates.get(visibilityKey('catalog-meta',key)),edit=global?.category===page&&(!direct||global.updated_at>direct.updated_at)?global:direct;if(!edit)return x;
 const f={...(global?.category===page?metadataFilters(global):{}),...(direct?.category===page?metadataFilters(direct):{}),...metadataFilters(edit)},copy={...x,bsDisplayName:edit.title||x.bsDisplayName,bsFilters:{...(x.bsFilters||{}),...f}};
 if(edit.title&&typeof x.nombre==='string'&&!['electricos/electricos.html','herramientas/index.html','pinceles/index.html'].includes(page))copy.nombre=htmlSafe(edit.title);
 const set=(k,prop,convert=v=>v)=>{if(Object.hasOwn(f,k))copy[prop]=convert(f[k])};
 if(page==='herramientas/index.html')set('herramienta','tipo');
 if(page==='electricos/electricos.html'){set('cat','categoria');set('complemento','complemento');set('conexion','conexion');set('tipo-lampara','tipoLampara');if(Object.hasOwn(f,'tipo-lampara'))copy.tiposLampara=[f['tipo-lampara']];set('watts','watts',v=>v==='sin-dato'?null:Number(v));set('rpm','rpm',v=>v==='sin-dato'?null:Number(v))}
 if(page==='pinceles/index.html'){set('filtro','categoria');if(Object.hasOwn(f,'filtro')){copy.categorias=[f.filtro];copy.tipo=f.filtro.replace(/-/g,' ')}}
 if(page==='tips y press on/index.html'){set('tipo','tipo');set('forma','forma');if(f.tipo==='pega-press')copy.forma=''}
 if(page==='removedores/removedores.html'){set('tipo','tipo');if(Object.hasOwn(f,'zona')){copy.zona=f.zona;copy.zonas=[f.zona]}if(Object.hasOwn(f,'uso'))copy.usos=[f.uso]}
 return copy
}
function nativeEntries(page,items){
 const out=[];for(const x of items){const variants=x.variantes||x.colores||[],title=x.nombre||x.ref||nativeCode(x),base={category:page,code:nativeCode(x),title,variant:x.color||'',image:x.imagen||x.imagenes?.[0]||variants[0]?.imagen||'',type:x.tipo||x.categoria||'',filter_values:x.bsOriginalFilters||originalFilters(page,x)};const parent=nativeKey(page,x);out.push({...base,item_key:parent,parent:'',group:variants.length>0});for(const v of variants)out.push({...base,item_key:nativeKey(page,x,v),parent,code:v.codigo||base.code,variant:v.color||v.nombre||v.id,image:v.imagen||base.image,filter_values:{...base.filter_values,...originalFilters(page,v)},group:false});}return out;
}
function filterNative(page,items){
 const renamed=(key,x)=>nativeEdit(page,key,x);
 return items.flatMap(x=>{if(visibilityOff(nativeKey(page,x))||window.BellaProductVisibility?.isHidden(nativeCode(x)))return [];const base=renamed(nativeKey(page,x),x),key=Array.isArray(x.variantes)&&x.variantes.length?'variantes':Array.isArray(x.colores)&&x.colores.length?'colores':'';if(!key)return [base];const variants=x[key].filter(v=>!visibilityOff(nativeKey(page,x,v))).map(v=>renamed(nativeKey(page,x,v),v));if(!variants.length)return [];const copy={...base,[key]:variants};if(x.imagen&&variants.length!==x[key].length)copy.imagen=variants[0].imagen||x.imagen;return [copy];});
}

const nativePages={'herramientas/index.html':'HERRAMIENTAS','electricos/electricos.html':'equipos','pinceles/index.html':'CATALOGO','tips y press on/index.html':'PRODUCTOS','gel solido/index.html':'grupos','gel de construccion/index.html':'PRODUCTOS','base-coat.html':'gruposBaseCoat','base-rubber-color.html':'gruposBaseRubber','base-rubber-transparente.html':'gruposBaseRubber','top-coat.html':'grupos','monomeros/monomeros.html':'productosMonomero','preparadores/protein-bond.html':'grupos','preparadores/primer.html':'productos','top-matte.html':'productosPagina','removedores/removedores.html':'productos','liquido-moldeador.html':'productos','bases-traslucidas-chics-fashion.html':'productos','bases-traslucidas-latin.html':'productosPagina','ojo-de-gato-chics-fashion.html':'productosPagina','ojo-de-gato-latin.html':'productosPagina','ojo-de-gato-queenigth.html':'productosPagina','vitral-queenigth.html':'productosPagina'};
const groupedPages=new Set(['gel solido/index.html','base-coat.html','base-rubber-color.html','base-rubber-transparente.html','top-coat.html','monomeros/monomeros.html','preparadores/protein-bond.html','preparadores/primer.html']);
const fixedTonePages=new Set(['bases-traslucidas-chics-fashion.html','bases-traslucidas-latin.html','ojo-de-gato-chics-fashion.html','ojo-de-gato-latin.html','ojo-de-gato-queenigth.html','vitral-queenigth.html']);
function nativeConfig(page,x){
 if(fixedTonePages.has(page))return {codigo:x.codigoOdoo||x.codigo||'',uid:x.clave||String(x.ref)+'|'+String(x.ml||''),nombre:(x.nombre||label(page))+' · Ref. '+x.ref+(x.ml?' · '+x.ml+' ml':''),imagen:x.imagen||'',tipo:'Tono',color:String(x.ref)};
 if(groupedPages.has(page)){const prefix=page==='base-coat.html'?'Base Coat':page==='top-coat.html'?'Top Coat':page.startsWith('base-rubber')?'Base Rubber':label(page);return {codigo:x.clave||x.id,uid:x.clave||x.id,nombre:x.nombre||prefix+' '+x.marca+(x.ref?' · Ref. '+x.ref:''),imagen:x.imagen,tipo:x.formato||x.marca,variantes:(x.opciones||[]).map(o=>({id:String(o.codigo||'')+'|'+(o.tono||o.ml||''),codigo:String(o.codigo||''),color:o.tono||o.ml||o.codigo,imagen:o.imagen||x.imagen}))}}
 if(page==='removedores/removedores.html')return {...x,variantes:(x.variantes||[]).map(v=>({...v,id:v.codigo,color:v.nombre||[v.tamano,v.olor].filter(Boolean).join(' · '),imagen:v.imagen||x.imagen}))};
 if(page==='top-matte.html'||page==='liquido-moldeador.html')return {...x,nombre:x.nombre||x.ref,imagen:x.imagen||x.img};
 if(page==='tips y press on/index.html'||page==='gel de construccion/index.html')return {codigo:x.codigoFijo||x.refs?.[0]||x.barcodes?.[0]||x.adminCode||x.id,uid:x.id,nombre:x.nombre,imagen:x.imagen||x.img||x.imagenes?.[0]?.src,tipo:x.tipo||x.marca,variantes:(x.imagenes||[]).filter(v=>v&&typeof v==='object'&&v.color).map(v=>({color:v.color,imagen:v.src}))};
 return x;
}
function nativeDisabled(page,x){const cfg=nativeConfig(page,x);return visibilityOff(nativeKey(page,cfg))||!!window.BellaProductVisibility?.isHidden(nativeCode(cfg))}
function filterGrouped(page,items){return items.flatMap(x=>{const cfg=nativeConfig(page,x);if(visibilityOff(nativeKey(page,cfg)))return [];const opciones=x.opciones.flatMap((o,i)=>!visibilityOff(nativeKey(page,cfg,cfg.variantes[i]))&&!window.BellaProductVisibility?.isHidden(o.codigo)?[nativeEdit(page,nativeKey(page,cfg,cfg.variantes[i]),o)]:[]);return opciones.length?[{...nativeEdit(page,nativeKey(page,cfg),x),opciones}]:[]})}
function filterTips(items){const page='tips y press on/index.html';return items.flatMap(x=>{const cfg=nativeConfig(page,x);if(visibilityOff(nativeKey(page,cfg))||window.BellaProductVisibility?.isHidden(nativeCode(cfg)))return [];const base=nativeEdit(page,nativeKey(page,cfg),x);if(!cfg.variantes.length)return [base];const imagenes=x.imagenes.filter((v,i)=>!visibilityOff(nativeKey(page,cfg,cfg.variantes[i])));if(!imagenes.length)return [];return [{...base,imagenes,colores:imagenes.map(v=>String(v.color).toLowerCase())}]})}
function filterLegacy(page,items,match){const V=window.BellaProductVisibility;return items.filter(x=>!nativeDisabled(page,x)&&!(match&&V?.allMatching((p,k)=>match(x,p,k)))).map(x=>nativeEdit(page,nativeKey(page,nativeConfig(page,x)),x))}
function filterRemovedores(items){const page='removedores/removedores.html';return items.flatMap(x=>{const cfg=nativeConfig(page,x);if(nativeDisabled(page,x))return [];const base=nativeEdit(page,nativeKey(page,cfg),x);if(!x.variantes?.length)return [base];const variantes=x.variantes.flatMap((v,i)=>!visibilityOff(nativeKey(page,cfg,cfg.variantes[i]))&&!window.BellaProductVisibility?.isHidden(v.codigo)?[nativeEdit(page,nativeKey(page,cfg,cfg.variantes[i]),v)]:[]);return variantes.length?[{...base,variantes}]:[]})}
function whenVisibility(fn){return Promise.resolve(window.BellaProductVisibility?.ready).then(()=>visibilityLoad()).catch(e=>console.warn('Visibilidad de productos',e)).then(fn)}
function readNativeSource(source,name){
 const m=new RegExp('(?:const|let|var)\\s+'+name+'\\s*=\\s*\\[').exec(source);if(!m)throw Error('No se encontró el listado original');
 const start=m.index+m[0].length-1;let depth=0,quote='',escaped=false,end=-1;
 for(let i=start;i<source.length;i++){const ch=source[i];if(quote){if(escaped){escaped=false;continue}if(ch==='\\'){escaped=true;continue}if(ch===quote)quote='';continue}if(ch==='"'||ch==="'"){quote=ch;continue}if(ch==='['||ch==='{')depth++;if(ch===']'||ch==='}'){depth--;if(depth===0){end=i+1;break}}}
 if(end<0)throw Error('Listado original incompleto');let raw=source.slice(start,end);try{return JSON.parse(raw)}catch{}
 raw=raw.replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|([A-Za-z_$][\w$]*)\s*(?=:)/g,(token,key)=>{if(key)return JSON.stringify(key);if(token[0]==='"')return token.replace(/\\'/g,"'");return JSON.stringify(token.slice(1,-1).replace(/\\(['"\\])/g,'$1').replace(/\\n/g,'\n').replace(/\\r/g,'\r').replace(/\\t/g,'\t'))}).replace(/,\s*([}\]])/g,'$1');
 return JSON.parse(raw);
}
const staticSelector='article[data-codigo-odoo],article[data-ref],.producto-card[data-ref],article[data-codigo],.producto-card[data-codigo-odoo]';
function staticEntry(card,page,base){
 if(card.dataset.bsMediaId||card.closest('.bs-media-section'))return null;
 const im=card.querySelector('.producto-imagen-wrap img,.product-image img,.producto-img img,img.producto-imagen,.visual img,.imagen img,.foto img,img');if(!im)return null;
 const code=String(card.dataset.codigoOdoo||card.dataset.codigo||card.dataset.ref||'').trim(),ref=String(card.dataset.ref||'').trim();if(!code)return null;
 const raw=im.dataset.bsOriginalImage||im.getAttribute('src');if(!raw)return null;let image;try{image=new URL(raw,base).href;if(!originalURL(image))return null}catch{return null}
 const title=(card.querySelector('.producto-ref,h3,h2,h4')?.textContent||im.alt||ref||code).trim();
 return {item_key:visibilityKey('static',page,code,ref,originalURL(image)),category:page,code,title,variant:ref&&ref!==code?ref:'',image,type:'Ficha original',parent:'',group:false,filter_values:Object.fromEntries(['ml','cat','tipo','forma','color','filtro','zona','uso'].flatMap(k=>card.dataset[k]?[[k,card.dataset[k]]]:[]))};
}
async function nativeCatalog(page){
 if(!categories.includes(page))return [];
 const sourcePage=categoryPages[page]||page,r=await fetch(new URL(sourcePage,root),{cache:'no-cache',signal:AbortSignal.timeout(20000)});if(!r.ok)throw Error('No se pudo consultar '+page);
 const source=await r.text(),base=new URL(sourcePage,root);
 if(nativePages[page])return nativeEntries(page,readNativeSource(source,nativePages[page]).map(x=>({...nativeConfig(page,x),bsOriginalFilters:originalFilters(page,x)}))).map(x=>({...x,image:x.image?new URL(x.image,base).href:''}));
 const doc=new DOMParser().parseFromString(source,'text/html'),docBase=new URL(doc.querySelector('base')?.getAttribute('href')||'.',base);
 return [...new Map([...doc.querySelectorAll(staticSelector)].map(card=>staticEntry(card,page,docBase)).filter(Boolean).map(x=>[x.item_key,x])).values()];
}
function mediaGroupKey(r){return r.filter_values?.multi_group?visibilityKey('media-group',r.category,r.filter_values.multi_group):''}
function mediaVisibilityEntries(list){const out=[],groups=new Map();for(const r of list){if(!r.published||r.original_image)continue;const e=mediaEntry(r),parent=mediaGroupKey(r);if(parent&&!groups.has(parent))groups.set(parent,{...e,item_key:parent,parent:'',group:true,variant:'',type:'Carta o producto completo'});out.push({...e,parent})}return [...groups.values(),...out]}
function installStaticVisibility(){
 let page;try{page=decodeURIComponent(location.pathname.slice(root.pathname.length));if(page.endsWith('/'))page+='index.html';page=Object.keys(categoryPages).find(k=>categoryPages[k]===page)||page}catch{return}
 if(!categories.includes(page)||nativePages[page])return;
 const style=document.createElement('style');style.textContent='.bs-product-visibility-off{display:none!important}';document.head.append(style);
 let ready=false,pending=false;
 function apply(){pending=false;for(const card of document.querySelectorAll(staticSelector)){if(card.dataset.bsMediaId||card.closest('.bs-media-section'))continue;let k=card.dataset.bsVisibilityKey;if(!k){const entry=staticEntry(card,page,document.baseURI);if(!entry)continue;k=card.dataset.bsVisibilityKey=entry.item_key}if(ready){const edit=visibilityStates.get(visibilityKey('catalog-meta',k))||visibilityStates.get(visibilityKey('catalog-meta',inventoryKey(card.dataset.codigoOdoo||card.dataset.codigo||card.dataset.ref)));if(edit?.category===page){const title=card.querySelector('h3,h2,h4');if(title&&edit.title&&title.childElementCount===0&&title.textContent!==edit.title)title.textContent=edit.title;const f=metadataFilters(edit);for(const key of ['ml','cat','tipo','forma','color','filtro','zona','uso'])if(Object.hasOwn(f,key)&&card.dataset[key]!==f[key])card.dataset[key]=f[key];}if(visibilityOff(k)){card.classList.add('bs-product-visibility-off');card.inert=true;card.setAttribute('aria-hidden','true')}}}}
 apply();visibilityLoad().then(()=>{ready=true;apply();const observer=new MutationObserver(()=>{if(!pending){pending=true;requestAnimationFrame(apply)}});observer.observe(document.body,{subtree:true,childList:true})}).catch(e=>console.warn('Visibilidad de fichas',e));
}

const inventoryKey=code=>visibilityKey('inventory',code);
function inventoryEntryCategory(p){
 const n=norm(p?.nombre).replace(/[^A-Z0-9]+/g,' ');
 if(!/ESMALTE|SEMIPERMANENTE|ACEITE PARA HERRAMIENTAS|ACEITE PARA DRILL|REMOVEDOR/.test(n)&&spaType(n)&&(!/\bJELLY\b/.test(n)||/\bSPA\b|SAL|BOMBA|HIDRAT/.test(n))&&(!/ACEITE/.test(n)||/CUTICULA|SPA|CORPORAL|MASAJE/.test(n)))return 'spa.html';
 const rules=[[/REMOVEDOR|ACETONA/,'removedores/removedores.html'],[/LAMPARA|DRILL|EXTRACTOR|TORNO|RASPACALLOS ELECTRIC|TINA ELECTRIC/,'electricos/electricos.html'],[/CORTA ?CUTICULA|CORTA ?UNA|ALICATE|TIJERA|PINZA|PUSHER|REPUJADOR|EMPUJADOR|GUILLOTINA|IMAN|CEPILLO|RASPACALLOS|ESPATULA|GUBIA|CURETA|PALO.*NARANJ|LIMA METALICA/,'herramientas/index.html'],[/TIPS|PRESS ON|UNAS POSTIZAS/,'tips y press on/index.html'],[/NIVELADOR|NIVEL.*PH/,'preparadores/nivelador-ph.html'],[/PRIMER|ULTRABOND/,'preparadores/primer.html'],[/PROTEIN BOND/,'preparadores/protein-bond.html'],[/MOLDEADOR|POLY SMOOTH/,'liquido-moldeador.html'],[/MONOMERO/,'monomeros/monomeros.html'],[/POLYGEL|POLY GEL/,'polygel/polygel.html'],[/BUILDER/,'builder gel/index.html'],[/GEL DE CONSTRUCCION/,'gel de construccion/index.html'],[/GEL SOLIDO|3D GEL/,'gel solido/index.html'],[/POLVO ACRILICO|ACRILICO EN POLVO/,'polvos-acrilicos/polvos-acrilicos.html'],[/TOP MATTE/,'top-matte.html'],[/TOP COAT/,'top-coat.html'],[/BASE COAT/,'base-coat.html'],[/BLOOMING/,'blooming-canm.html'],[/PAINTING GEL/,'gel-nail-art/painting-gel.html'],[/SPIDER GEL/,'gel-nail-art/spider-gel.html'],[/GEL METALIZADO/,'gel-nail-art/gel-metalizado.html'],[/GEL RELIEVE/,'gel-nail-art/gel-relieve.html'],[/GEL SATURACION/,'gel-nail-art/gel-saturacion.html']];
 for(const [re,c] of rules)if(re.test(n))return c;
 if(/PINCEL|LINER|KOLINSKY|PUNZON|BRUSH/.test(n)&&!/ESMALTE|GEL/.test(n))return 'pinceles/index.html';
 const brand=/MUNABB|MUNA BB/.test(n)?'munabb7ml':/\bMUNA\b/.test(n)?'muna':/\bCANM\b|\bCAM\b/.test(n)?'canm':/\bCLOE\b/.test(n)?'cloe':/\bLATIN\b/.test(n)?'latin':/QUEENI?GHT|QUEENIGTH/.test(n)?'queenigth':/CHIC.?S FASHION|CHICS/.test(n)?'chics-fashion':/\bILU\b/.test(n)?'ilu':/\bMASGLO\b/.test(n)?'masglo':/\bBRESCIA\b/.test(n)?'brescia':'';
 if(brand==='ilu'&&/ESMALTE|BASE|GEL/.test(n))return 'esmaltes-ilu/tonos-ilu.html';
 if(brand==='masglo')return /OJO DE GATO/.test(n)?'masglo-ojo-de-gato.html':/BASE/.test(n)?'masglo-bases.html':/BRILLO/.test(n)?'masglo-brillos.html':/GEL EVOLUTION|TAPA NEGRA/.test(n)?'masglo-tapa-negra.html':'masglo-tapa-azul.html';
 if(brand==='brescia')return /BASE/.test(n)?'brescia-bases.html':/BRILLO/.test(n)?'brescia-brillos.html':'brescia-esmaltes.html';
 if(brand==='chics-fashion'&&/12 ML|COMERCIAL|TRADICIONAL/.test(n)&&!/SEMIPERMANENTE/.test(n))return /BASE/.test(n)?'chics-fashion-tradicional-bases.html':/BRILLO/.test(n)?'chics-fashion-tradicional-brillos.html':'chics-fashion-tradicional.html';
 if(brand&&/BASE.*TRASLUC|BASE.*TRANSLUC|BASE.*ICE GEL|BASE.*NEW COLLECTION/.test(n)){const c=brand==='queenigth'?'bases-queenigth.html':'bases-traslucidas-'+brand+'.html';if(categories.includes(c))return c}
 if(/BASE RUBB?ER/.test(n))return /CLEAR|TRANSPARENTE/.test(n)?'base-rubber-transparente.html':'base-rubber-color.html';
 if(brand&&/OJO DE GATO/.test(n)){const c='ojo-de-gato-'+brand+'.html';if(categories.includes(c))return c}
 if(brand==='muna'){for(const [word,c] of [['JELLY','jelly-muna.html'],['MACARRON','macarron-muna.html'],['SATIN','satin-nail-muna.html'],['SHELL','shell-muna.html'],['FLUORESC','fluorescente-muna.html'],['CRAQUEL','craquelados-muna.html'],['REFLECT','reflectivos-muna.html'],['SATURADO','saturado-gel-muna.html']])if(n.includes(word))return c}
 if(brand==='queenigth'&&/VITRAL/.test(n))return 'vitral-queenigth.html';
 if(brand&&/ESMALTE|SEMIPERMANENTE/.test(n)){const c='carta-colores-'+(brand==='muna'?'muna12ml':brand)+'.html';if(categories.includes(c))return c}
 return 'inventario-completo';
}
function inventoryVisibilityEntries(inv,known=[]){const assigned=new Map();for(const x of known){if(x.group||!x.code)continue;const k=norm(x.code);if(!assigned.has(k))assigned.set(k,new Set());assigned.get(k).add(x.category)}return Object.entries(inv).map(([code,p])=>{const matches=new Set();for(const v of [code,p.codigo,p.codigo_barras,p.codigo_original_odoo,p.referencia_interna])for(const c of assigned.get(norm(v))||[])matches.add(c);const category=matches.size===1?[...matches][0]:inventoryEntryCategory(p);return {item_key:inventoryKey(code),category,code,title:String(p.nombre||code),variant:'',image:'',group:false,parent:'',global:true,type:'Referencia completa · todos los colores',aliases:[p.codigo,p.codigo_original_odoo,p.codigo_barras,p.referencia_interna].filter(Boolean),stock:p.disponible,price:p.precio_venta}})}

function mediaEntry(r){return {item_key:rowKey(r),category:r.category,code:r.code,title:r.filter_values?.multi_name||r.title,variant:r.filter_values?.multi_tone||r.variant||r.reference||'',image:media(r.image_path),group:false,parent:'',filter_values:r.filter_values||{},type:r.published?'Publicado':'Imagen no publicada'};}
async function visibilitySave(item,disabled,token){const {item_key,category,code,title,variant}=item;const a=await request(visibilityTable+'?on_conflict=item_key',{token,method:'POST',body:{item_key,category,code,title,variant,disabled,updated_at:new Date().toISOString()},headers:{Prefer:'resolution=merge-duplicates,return=representation'}});if(!Array.isArray(a)||a.length!==1||a[0].item_key!==item_key||a[0].disabled!==disabled)throw Error('No se confirmó el estado');visibilityStates.set(item_key,a[0]);return a[0];}

installStaticVisibility();
function displayName(row){const title=String(row.title||''),detail=String(row.filter_values?.multi_tone||row.variant||'').trim();return detail&&!norm(title).endsWith(norm(detail))?title+' · '+detail:title}
window.BellaCatalog={productBounds,queenTone,metadataFilters,originalFilters,displayName,inventoryKey,inventoryVisibilityEntries,visibilityLoad,visibilitySave,visibilityOff,nativeKey,nativeEntries,nativeCatalog,nativePages,filterNative,filterGrouped,filterTips,filterRemovedores,filterLegacy,whenVisibility,nativeDisabled,nativeConfig,mediaEntry,mediaVisibilityEntries,mediaGroupKey,rowKey,categoryPages,root,api,key,bucket,admin,categories,label,money,request,media,inventory,rows,el,norm,originalURL,scanFilters,categoryFilters,suggestedFilter,spaType,limaType,htmlSafe,allFilter,categoryImages,matchImages};
})();
