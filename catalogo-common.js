(()=>{'use strict';
const root=new URL('.',document.currentScript.src), api='https://xpnfdyfnaromfwkontid.supabase.co', key='sb_publishable_rDPaAHVm_DuCL7FBvQZ12Q_B24XlTcl', bucket='bellashop-catalogo', admin='af355592-ca3b-44a3-8866-a14e2d7f51f2';
const categoryPages={"chics-fashion-tradicional-categorias.html":"tradicional-chics-fashion/index.html","chics-fashion-tradicional.html":"tradicional-chics-fashion/carta-de-colores/index.html","chics-fashion-tradicional-bases.html":"tradicional-chics-fashion/bases/index.html","chics-fashion-tradicional-brillos.html":"tradicional-chics-fashion/brillos/index.html"};
const categories=["base-coat.html","base-rubber-color.html","base-rubber-transparente.html","bases-queenigth.html","bases-traslucidas-canm.html","bases-traslucidas-chics-fashion.html","bases-traslucidas-cloe.html","bases-traslucidas-latin.html","bases-traslucidas-muna.html","bases-traslucidas-munabb7ml.html","blooming-canm.html","brescia-bases.html","brescia-brillos.html","brescia-esmaltes.html","builder gel/index.html","carta-colores-canm.html","carta-colores-chics-fashion.html","carta-colores-cloe.html","carta-colores-latin.html","carta-colores-muna12ml.html","carta-colores-munabb7ml.html","carta-colores-queenigth.html","chics-fashion-tradicional.html","chics-fashion-tradicional-bases.html","chics-fashion-tradicional-brillos.html","craquelados-muna.html","electricos/electricos.html","esmaltes-ilu/base-rubber-force.html","esmaltes-ilu/color-nail-gel.html","esmaltes-ilu/ojo-de-gato.html","esmaltes-ilu/preparadores-bases.html","esmaltes-ilu/tonos-ilu.html","fluorescente-muna.html","gel de construccion/index.html","gel solido/index.html","gel-nail-art/gel-metalizado.html","gel-nail-art/gel-relieve.html","gel-nail-art/gel-saturacion.html","gel-nail-art/gel-solido.html","gel-nail-art/painting-gel.html","gel-nail-art/spider-gel.html","herramientas/index.html","jelly-muna.html","liquido-moldeador.html","liquidos.html","macarron-muna.html","masglo-bases.html","masglo-brillos.html","masglo-ojo-de-gato.html","masglo-tapa-azul.html","masglo-tapa-negra.html","monomeros/monomeros.html","ojo-de-gato-canm.html","ojo-de-gato-chics-fashion.html","ojo-de-gato-cloe.html","ojo-de-gato-latin.html","ojo-de-gato-muna.html","ojo-de-gato-queenigth.html","pinceles/index.html","polvos-acrilicos/polvos-acrilicos.html","polygel/polygel.html","preparadores/nivelador-ph.html","preparadores/primer.html","preparadores/protein-bond.html","reflectivos-muna.html","removedores/removedor-gel.html","removedores/removedor-liquido.html","removedores/removedores.html","satin-nail-muna.html","saturado-gel-muna.html","semi-queenight/bases-traslucidas.html","shell-muna.html","tips y press on/index.html","top-coat.html","top-matte.html","vitral-queenigth.html"];
const label=p=>p.replace(/\.html$/,'').replace(/\/index$/,'').replace(/\//g,' · ').replace(/-/g,' ').toUpperCase();
const money=v=>new Intl.NumberFormat('es-CO',{style:'currency',currency:'COP',maximumFractionDigits:0}).format(v);
async function request(path,{token,method='GET',body,headers={}}={}){const h={apikey:key,...headers};if(token)h.Authorization='Bearer '+token;if(body&&!(body instanceof Blob)){h['Content-Type']='application/json';body=JSON.stringify(body)}const r=await fetch(api+path,{method,headers:h,body,cache:'no-store',signal:AbortSignal.timeout(25000)});const t=await r.text();let data;try{data=JSON.parse(t)}catch{data=t}if(!r.ok)throw Object.assign(Error(data?.message||data?.msg||data?.error_description||data?.error||('HTTP '+r.status)),{status:r.status});return data}
const media=path=>api+'/storage/v1/object/public/'+bucket+'/'+path.split('/').map(encodeURIComponent).join('/');
let invPromise;function inventory(){return invPromise??=(fetch(new URL('inventario.json',root),{cache:'no-store',signal:AbortSignal.timeout(25000)}).then(r=>{if(!r.ok)throw Error('Inventario no disponible');return r.json()}).then(d=>{if(!d.productos||typeof d.productos!=='object')throw Error('Inventario inválido');return d.productos}).catch(e=>{invPromise=null;throw e}))}
async function rows(category,token){let all=[];for(let off=0;;off+=500){let q=new URLSearchParams({select:'*',order:'id.asc',limit:'500',offset:String(off)});if(category)q.set('category','eq.'+category);if(!token)q.set('published','eq.true');const a=await request('/rest/v1/bs_catalog_media?'+q,{token});if(!Array.isArray(a))throw Error('Catálogo inválido');all.push(...a);if(a.length<500)return all;}}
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
window.BellaCatalog={categoryPages,root,api,key,bucket,admin,categories,label,money,request,media,inventory,rows,el,norm,originalURL,scanFilters,categoryFilters,suggestedFilter,htmlSafe,allFilter,categoryImages,matchImages};
})();