const productoChics={logo:"imagenes/logo chics.png",imagen:"tradicional-chics-fashion/carta-de-colores/CARTA%20TRADICIONAL.png",clave:"esmalte-tradicional-chics",nombre:"Esmalte Tradicional Chic’s Fashion",ml:"12 ml"};
let inventarioProductos={},estadoInventario="cargando",seleccion=null,coincidencias=[],imagenActual=productoChics.imagen,refElegida="";
const elegidos=new Map();
function guardarActual(){if(elegidos.has(refElegida)&&seleccion&&stockDe(seleccion)>0&&Number(seleccion.precio_venta)>0)elegidos.set(refElegida,{p:seleccion,cantidad:Number(document.querySelector(".cantidad-input").value)||1});}
function resumenMultiple(){const box=document.getElementById("chicsMultiple");if(!box)return;box.replaceChildren();let total=0;for(const [ref,item] of elegidos){const row=document.createElement("div");row.style.cssText="display:flex;align-items:center;gap:8px;margin:6px 0";const label=document.createElement("button");label.type="button";label.textContent="REF. "+ref+" × "+item.cantidad+" · "+dinero(item.p.precio_venta*item.cantidad);label.style.cssText="flex:1;text-align:left;border:0;background:#fff0f5;padding:8px;border-radius:8px;color:#a5446c;cursor:pointer";label.onclick=()=>{guardarActual();abrirReferencia(ref);};const quitar=document.createElement("button");quitar.type="button";quitar.textContent="×";quitar.setAttribute("aria-label","Quitar "+ref);quitar.onclick=()=>elegirReferencia(ref);row.append(label,quitar);box.append(row);total+=item.p.precio_venta*item.cantidad;}const t=document.querySelector("#productoChics .total-compra strong"),b=document.querySelector("#productoChics .agregar-pedido");if(elegidos.size)t.textContent=dinero(total);b.disabled=!elegidos.size;b.textContent=elegidos.size>1?"AGREGAR "+elegidos.size+" TONOS AL PEDIDO":"AGREGAR AL PEDIDO";for(const b of document.querySelectorAll(".chics-ref")){const active=elegidos.has(b.dataset.ref);b.setAttribute("aria-pressed",String(active));let mark=b.querySelector(".chics-check");if(active&&!mark){mark=document.createElement("span");mark.className="chics-check";mark.textContent="✓";mark.style.cssText="position:absolute;right:0;top:0;background:#a5446c;color:white;border-radius:50%;width:17px;height:17px;display:grid;place-items:center;font-size:12px";b.querySelector(".chics-swatch").append(mark)}else if(!active&&mark)mark.remove();}}
function abrirReferencia(ref){refElegida=ref;document.getElementById("referenciaChics").value=ref;const item=elegidos.get(ref);consultarReferencia();if(item){elegidos.set(ref,item);seleccion=item.p;document.getElementById("varianteChics").value=item.p.codigo;document.querySelector(".cantidad-input").value=item.cantidad;}actualizar();}
const dinero=v=>"$"+Number(v).toLocaleString("es-CO");
const normalizar=s=>String(s||"").toUpperCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[´’']/g,"").replace(/\s+/g," ").trim();
const refNorm=s=>normalizar(s).replace(/^REF\.?\s*/,"").replace(/^0+(?=\d)/,"");
const stockDe=p=>Math.max(0,Math.floor(Number(p?.disponible)||0));
function datos(){return Object.entries(inventarioProductos).flatMap(([codigo,p])=>{const n=normalizar(p.nombre);const m=n.match(/\bREF\.?\s*([A-Z0-9]+)/);if(!m||!n.includes("ESMALTE COMERCIAL")||!(/12\s*ML/.test(n))||!n.includes("CHICS FASHION"))return [];return [{...p,codigo,ref:refNorm(m[1]),variante:/\bBROCHA\b/.test(n)?"Brocha":/\bPINCEL\b/.test(n)?"Pincel":"Estándar"}]})}

const refsCarta=[...Array.from({length:96},(_,i)=>String(i+1)),"1P","21P"];
const centrosX=[241,330,423,516,602,688,774,861,947,1034,1122],centrosY=[330,411,498,578,665,745,832,913,997];
function opcionesDe(ref,productos=datos()){
 const aplicador=ref==="1P"||ref==="21P"?"Pincel":ref==="1"||ref==="21"?"Brocha":null;
 const base=aplicador==="Pincel"?ref.slice(0,-1):ref;
 let matches=productos.filter(p=>p.ref===base&&(!aplicador||p.variante===aplicador));
 const real=matches.filter(p=>/^\d{8,}$/.test(p.codigo));
 if(real.length)matches=real;
 return matches.sort((a,b)=>Number(stockDe(b)>0&&Number(b.precio_venta)>0)-Number(stockDe(a)>0&&Number(a.precio_venta)>0)||stockDe(b)-stockDe(a));
}
function estadoRef(ref,productos=datos()){
 const opciones=opcionesDe(ref,productos);
 if(!opciones.length)return "missing";
 if(!opciones.some(p=>stockDe(p)>0))return "sold";
 return opciones.some(p=>stockDe(p)>0&&Number(p.precio_venta)>0)?"available":"unpriced";
}
const mensajes={available:"Disponible",sold:"Temporalmente no disponible",missing:"Código no encontrado",unpriced:"Precio no disponible"};
function renderReferencias(){
 const grid=document.getElementById("tonosChics"),productos=datos(),extra=[...new Set(productos.map(p=>p.ref))].filter(r=>!refsCarta.includes(r)&&!["G1","G9"].includes(r)).sort((a,b)=>a.localeCompare(b,"es",{numeric:true}));
 grid.replaceChildren();
 for(const ref of [...refsCarta,...extra]){
  const V=window.BellaProductVisibility;if(V?.allMatching(p=>{const n=normalizar(p.nombre),m=n.match(/\bREF\.?\s*([A-Z0-9]+)/);if(!m||!n.includes('ESMALTE COMERCIAL')||!/12\s*ML/.test(n)||!n.includes('CHICS FASHION'))return false;const base=ref==='1P'||ref==='21P'?ref.slice(0,-1):ref;if(refNorm(m[1])!==base)return false;return ref==='1P'||ref==='21P'?/\bPINCEL\b/.test(n):ref==='1'||ref==='21'?/\bBROCHA\b/.test(n):true}))continue;
  const estado=estadoInventario==="listo"?estadoRef(ref,productos):"loading",b=document.createElement("button"),sw=document.createElement("span"),label=document.createElement("span");
  b.type="button";b.className="chics-ref "+estado;b.dataset.ref=ref;b.setAttribute("aria-pressed",String(elegidos.has(ref)));b.setAttribute("aria-label","Referencia "+ref+" · "+(mensajes[estado]||"Inventario no disponible"));b.title=mensajes[estado]||"Inventario no disponible";b.disabled=estado==="loading";
  sw.className="chics-swatch";sw.setAttribute("aria-hidden","true");
  let xy=null;const n=Number(ref);
  if(ref==="1P")xy=[999,997];else if(ref==="21P")xy=[1083,997];else if(Number.isInteger(n)&&n>=1&&n<=96)xy=[centrosX[(n-1)%11],centrosY[Math.floor((n-1)/11)]];
  if(xy){const crop=66,W=2067,H=1184;sw.style.backgroundImage='url("'+productoChics.imagen+'")';sw.style.backgroundSize=(W/crop*100)+"% "+(H/crop*100)+"%";sw.style.backgroundPosition=((xy[0]-crop/2)/(W-crop)*100)+"% "+((xy[1]-crop/2)/(H-crop)*100)+"%"}else{sw.classList.add("sin-muestra");sw.textContent="REF"}
  if(estado!=="available"&&estado!=="loading"){const mark=document.createElement("span");mark.className="chics-mark";mark.textContent=estado==="sold"?"×":"!";sw.append(mark)}
  label.textContent=ref;b.append(sw,label);b.onclick=()=>elegirReferencia(ref,true);grid.append(b);
 }
 const total=refsCarta.concat(extra).filter(r=>estadoRef(r,productos)==="available").length;document.getElementById("chicsResumen").textContent=estadoInventario==="listo"?total+" referencias disponibles":estadoInventario==="error"?"No fue posible consultar el inventario.":"Consultando inventario…";
 document.getElementById("chicsExtra").hidden=!extra.length;
}
function elegirReferencia(ref,scroll=false){
 guardarActual();ref=refNorm(ref);
 if(elegidos.has(ref)){elegidos.delete(ref);abrirReferencia([...elegidos.keys()].at(-1)||"");}
 else {const p=opcionesDe(ref).find(p=>stockDe(p)>0&&Number(p.precio_venta)>0);if(p)elegidos.set(ref,{p,cantidad:1});abrirReferencia(ref);}
 resumenMultiple();
}

function crearProducto(){
  const grid=document.getElementById("gridProductos");
  grid.innerHTML=`
    <article class="producto" id="productoChics" data-stock="0" data-encontrado="false">
      <div class="imagen-contenedor" style="aspect-ratio:4/3;background:#fff1f5;">
        <span class="badge" style="display:none!important" aria-hidden="true"></span>
        <img src="${productoChics.imagen}" alt="Carta de colores Chic’s Fashion Tradicional"
             loading="eager" style="object-fit:contain;cursor:zoom-in;">
        
      </div>

      <div class="chics-palette"><button type="button" id="verCartaChics" class="selector-presentacion">VER CARTA EN GRANDE</button><h3>Elige tus referencias</h3><p id="chicsResumen" role="status">Consultando inventario…</p><div class="chics-legend"><span><i class="legend-available"></i> Disponible</span><span><i class="legend-sold">×</i> Agotado</span><span><i class="legend-missing">!</i> Código no encontrado</span></div><div id="tonosChics" class="chics-refs" aria-label="Referencias de la carta"></div><p id="chicsExtra" hidden>Referencias del inventario sin muestra en esta carta.</p></div><div class="info" id="compraChics">
        <img class="logo-marca-producto" src="${productoChics.logo}" alt="Chic’s Fashion">
        <div class="tipo">ESMALTE TRADICIONAL</div>
        <h3>Carta de Colores Chic’s Fashion</h3>

        <p style="font-size:13px;line-height:1.65;color:#765d65;margin:10px 0 16px;">
          Selecciona varios tonos. Toca nuevamente para quitar un tono; usa la lista para ajustar cantidades. 💕
        </p>

        <div class="presentacion-titulo">12 ml</div>
        <div class="precio-producto">—</div>
        <div class="unidad">Precio por unidad</div>

        <div class="presentacion-titulo" style="margin-top:14px;">REFERENCIA</div>
        <input id="referenciaChics" type="hidden"><div id="refSeleccionada" class="chics-selected" aria-live="polite">Selecciona un tono</div>
<label id="varianteLabel" hidden>TIPO DE APLICADOR <select id="varianteChics" class="selector-presentacion"></select></label>

        <div class="stock-producto" id="stockChics">Selecciona una referencia de la carta para consultar disponibilidad.</div>

        <div class="no-disponible-bloque" id="noDisponibleChics">TEMPORALMENTE NO DISPONIBLE</div>

        <div class="cantidad-titulo">CANTIDAD</div>
        <div class="cantidad-control">
          <button type="button" class="menos" disabled>−</button>
          <input type="number" class="cantidad-input" value="1" min="1" disabled>
          <button type="button" class="mas" disabled>+</button>
        </div>

        <div id="chicsMultiple" aria-live="polite"></div><div class="total-compra">
          <span>Total</span>
          <strong>—</strong>
        </div>

        <button type="button" class="agregar-pedido" disabled>AGREGAR AL PEDIDO</button>
      </div>
    </article>`;
  prepararTarjeta();
}


function obtenerCarrito(){try{const c=JSON.parse(localStorage.getItem("bellaShopCarrito"));return Array.isArray(c)?c:[]}catch{return []}}
function mostrarToast(m){const x=document.getElementById("toast");x.textContent=m;x.classList.add("mostrar");clearTimeout(window._toast);window._toast=setTimeout(()=>x.classList.remove("mostrar"),2300)}
function actualizar(){const t=document.getElementById("productoChics"),input=t.querySelector(".cantidad-input"),p=seleccion,stock=stockDe(p),price=Number(p?.precio_venta),ok=!!p&&stock>0&&Number.isFinite(price)&&price>0;const ref=refNorm(document.getElementById("referenciaChics").value);t.dataset.stock=stock;t.dataset.encontrado=String(!!p);t.dataset.referencia=ref;document.getElementById("refSeleccionada").textContent=ref?"REF. "+ref:"Selecciona un tono";t.classList.toggle("no-disponible",!!ref&&!ok);t.querySelector(".precio-producto").textContent=p&&price>0?dinero(price):"—";input.max=String(stock||1);input.value=Math.max(1,Math.min(stock||1,Math.floor(Number(input.value)||1)));t.querySelector(".total-compra strong").textContent=ok?dinero(price*Number(input.value)):"—";const bl=t.querySelector(".no-disponible-bloque"),st=t.querySelector(".stock-producto");bl.style.display=ref&&estadoInventario==="listo"&&!ok?"block":"none";bl.textContent=!p?"CÓDIGO NO ENCONTRADO":stock<=0?"TEMPORALMENTE NO DISPONIBLE":"PRECIO NO DISPONIBLE";st.textContent=estadoInventario==="cargando"?"Consultando inventario…":estadoInventario==="error"?"No fue posible consultar el inventario. Recarga la página.":!ref?"Selecciona una referencia de la carta.":ok?"Disponibles: "+stock:"";for(const x of t.querySelectorAll(".menos,.mas,.cantidad-input,.agregar-pedido"))x.disabled=!ok;guardarActual();resumenMultiple()}
function consultarReferencia(){const ref=refNorm(document.getElementById("referenciaChics").value),v=document.getElementById("varianteChics");coincidencias=ref?opcionesDe(ref):[];v.replaceChildren();for(const p of coincidencias){const o=document.createElement("option");o.value=p.codigo;o.textContent=p.variante+" · "+(Number(p.precio_venta)>0?dinero(p.precio_venta):"Sin precio")+" · "+stockDe(p)+" disponibles";v.append(o)}document.getElementById("varianteLabel").hidden=coincidencias.length<2;seleccion=coincidencias[0]||null;document.querySelector(".cantidad-input").value=1;actualizar()}
function prepararTarjeta(){const t=document.getElementById("productoChics"),ref=document.getElementById("referenciaChics"),input=t.querySelector(".cantidad-input"),img=t.querySelector(".imagen-contenedor img");const fuentes=[productoChics.imagen];let i=0;img.onerror=()=>{if(++i<fuentes.length){imagenActual=fuentes[i];img.src=imagenActual}else{img.hidden=true;document.getElementById("verCartaChics").disabled=true;const msg=document.createElement("p");msg.textContent="No se pudo cargar la carta de colores.";img.parentElement.append(msg)}};img.onload=()=>{imagenActual=fuentes[i]};const zoom=()=>{const d=document.createElement("dialog");d.style.cssText="max-width:96vw;max-height:94vh;border:0;border-radius:12px;padding:12px;margin:auto;overflow:auto";const close=document.createElement("button");close.textContent="Cerrar";close.style.cssText="display:block;margin:0 0 10px auto;padding:8px 15px";close.onclick=()=>d.close();const im=new Image();im.src=imagenActual;im.alt="Carta Chic’s Fashion";im.style.cssText="display:block;max-width:none;width:100%;min-width:min(700px,85vw);height:auto";const plus=document.createElement("button");plus.textContent="Ampliar / reducir";plus.style.padding="8px";let large=false;plus.onclick=()=>{large=!large;im.style.width=large?"180%":"100%"};d.append(close,plus,im);document.body.append(d);d.addEventListener("close",()=>d.remove(),{once:true});d.showModal()};img.onclick=zoom;document.getElementById("verCartaChics").onclick=zoom;document.getElementById("varianteChics").onchange=e=>{seleccion=coincidencias.find(p=>p.codigo===e.target.value)||null;input.value=1;actualizar()};t.querySelector(".menos").onclick=()=>{input.value=Number(input.value)-1;actualizar()};t.querySelector(".mas").onclick=()=>{input.value=Number(input.value)+1;actualizar()};input.oninput=actualizar;input.onchange=actualizar;t.querySelector(".agregar-pedido").onclick=agregarAlPedido;actualizar()}
async function cargarInventario(){try{const r=await fetch("inventario.json?actualizacion="+Date.now(),{cache:"no-store"});if(!r.ok)throw Error("HTTP");const d=await r.json();if(!d.productos||typeof d.productos!=="object")throw Error("Inválido");inventarioProductos=d.productos;estadoInventario="listo";renderReferencias();const q=new URLSearchParams(location.search).get("q");if(q){const p=datos().find(p=>p.codigo===q);const target=p?(p.variante==="Pincel"&&["1","21"].includes(p.ref)?p.ref+"P":p.ref):refNorm(q);elegirReferencia(target);const variante=coincidencias.find(p=>p.codigo===q);if(variante){seleccion=variante;document.getElementById("varianteChics").value=variante.codigo;actualizar()}}else actualizar()}catch(e){estadoInventario="error";renderReferencias();actualizar()}}
function agregarAlPedido(){
 guardarActual();const carrito=obtenerCarrito();let agregados=0;const pendientes=[];
 for(const [ref,item] of elegidos){const p=item.p,stock=stockDe(p),price=Number(p.precio_venta),clave=productoChics.clave+"-"+p.codigo,legacy=productoChics.clave+"-"+p.ref;const ex=carrito.find(x=>x.clave===clave),actual=carrito.filter(x=>x.clave===clave||String(x.codigo||"")===p.codigo||x.clave===legacy).reduce((n,x)=>n+(Number(x.cantidad)||0),0);const cantidad=Math.min(stock-actual,item.cantidad);if(cantidad<=0||!Number.isFinite(price)||price<=0){pendientes.push(ref);continue;}if(ex){ex.cantidad=Number(ex.cantidad)+cantidad;ex.precio=price;ex.imagen=imagenActual}else carrito.push({clave,codigo:p.codigo,nombre:productoChics.nombre+" "+productoChics.ml+(p.variante==="Estándar"?"":" · "+p.variante),referencia:ref,precio:price,cantidad,imagen:imagenActual,tipo:"individual"});agregados+=cantidad;if(cantidad<item.cantidad)pendientes.push(ref);}
 localStorage.setItem("bellaShopCarrito",JSON.stringify(carrito));elegidos.clear();abrirReferencia("");mostrarToast(agregados+" unidades agregadas"+(pendientes.length?" · Límite de stock: "+pendientes.join(", "):" 💕"));
}
crearProducto();renderReferencias();cargarInventario();