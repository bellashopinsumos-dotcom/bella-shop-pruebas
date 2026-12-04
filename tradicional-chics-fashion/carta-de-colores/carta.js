const productoChics={logo:"imagenes/logo chics.png",imagen:"tradicional-chics-fashion/carta-de-colores/carta-colores.jpg",clave:"esmalte-tradicional-chics",nombre:"Esmalte Tradicional Chic’s Fashion",ml:"12 ml"};
let inventarioProductos={},estadoInventario="cargando",seleccion=null,coincidencias=[],imagenActual=productoChics.imagen;
const dinero=v=>"$"+Number(v).toLocaleString("es-CO");
const normalizar=s=>String(s||"").toUpperCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[´’']/g,"").replace(/\s+/g," ").trim();
const refNorm=s=>normalizar(s).replace(/^REF\.?\s*/,"").replace(/^0+(?=\d)/,"");
const stockDe=p=>Math.max(0,Math.floor(Number(p?.disponible)||0));
function datos(){return Object.entries(inventarioProductos).flatMap(([codigo,p])=>{const n=normalizar(p.nombre);const m=n.match(/\bREF\.?\s*([A-Z0-9]+)/);if(!m||!n.includes("ESMALTE COMERCIAL")||!(/12\s*ML/.test(n))||!n.includes("CHICS FASHION"))return [];return [{...p,codigo,ref:refNorm(m[1]),variante:/\bBROCHA\b/.test(n)?"Brocha":/\bPINCEL\b/.test(n)?"Pincel":"Estándar"}]})}
function crearProducto(){
  const grid=document.getElementById("gridProductos");
  grid.innerHTML=`
    <article class="producto" id="productoChics" data-stock="0" data-encontrado="false">
      <div class="imagen-contenedor" style="aspect-ratio:4/3;background:#fff1f5;">
        <span class="badge" style="display:none!important" aria-hidden="true"></span>
        <img src="${productoChics.imagen}" alt="Carta de colores Chic’s Fashion Tradicional"
             loading="eager" style="object-fit:contain;cursor:zoom-in;">
        
      </div>

      <div class="info">
<button type="button" id="verCartaChics" class="selector-presentacion">VER CARTA EN GRANDE</button>
        <img class="logo-marca-producto" src="${productoChics.logo}" alt="Chic’s Fashion">
        <div class="tipo">ESMALTE TRADICIONAL</div>
        <h3>Carta de Colores Chic’s Fashion</h3>

        <p style="font-size:13px;line-height:1.65;color:#765d65;margin:10px 0 16px;">
          Mira la carta, escoge el color que más te guste y escribe exactamente su número de referencia. 💕
        </p>

        <div class="presentacion-titulo">12 ml</div>
        <div class="precio-producto">—</div>
        <div class="unidad">Precio por unidad</div>

        <div class="presentacion-titulo" style="margin-top:14px;">REFERENCIA</div>
        <input id="referenciaChics" class="selector-presentacion" type="text"
               inputmode="text" autocomplete="off" placeholder="Escribe la referencia, ej: 25"
               aria-label="Referencia Chic’s Fashion" list="tonosChics">
<datalist id="tonosChics"></datalist>
<label id="varianteLabel" hidden>TIPO DE APLICADOR <select id="varianteChics" class="selector-presentacion"></select></label>

        <div class="stock-producto" id="stockChics">Escribe el número de referencia de la carta para consultar disponibilidad.</div>

        <div class="no-disponible-bloque" id="noDisponibleChics">TEMPORALMENTE NO DISPONIBLE</div>

        <div class="cantidad-titulo">CANTIDAD</div>
        <div class="cantidad-control">
          <button type="button" class="menos" disabled>−</button>
          <input type="number" class="cantidad-input" value="1" min="1" disabled>
          <button type="button" class="mas" disabled>+</button>
        </div>

        <div class="total-compra">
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
function actualizar(){const t=document.getElementById("productoChics"),input=t.querySelector(".cantidad-input"),p=seleccion,stock=stockDe(p),price=Number(p?.precio_venta),ok=!!p&&stock>0&&Number.isFinite(price)&&price>0;const ref=refNorm(document.getElementById("referenciaChics").value);t.dataset.stock=stock;t.dataset.encontrado=String(!!p);t.dataset.referencia=ref;t.classList.toggle("no-disponible",!!ref&&!ok);t.querySelector(".precio-producto").textContent=p&&price>0?dinero(price):"—";input.max=String(stock||1);input.value=Math.max(1,Math.min(stock||1,Math.floor(Number(input.value)||1)));t.querySelector(".total-compra strong").textContent=ok?dinero(price*Number(input.value)):"—";const bl=t.querySelector(".no-disponible-bloque"),st=t.querySelector(".stock-producto");bl.style.display=ref&&estadoInventario==="listo"&&!ok?"block":"none";bl.textContent=!p?"CÓDIGO NO ENCONTRADO":stock<=0?"TEMPORALMENTE NO DISPONIBLE":"PRECIO NO DISPONIBLE";st.textContent=estadoInventario==="cargando"?"Consultando inventario…":estadoInventario==="error"?"No fue posible consultar el inventario. Recarga la página.":!ref?"Escribe o selecciona la referencia de la carta.":ok?"Disponibles: "+stock:"";for(const x of t.querySelectorAll(".menos,.mas,.cantidad-input,.agregar-pedido"))x.disabled=!ok}
function consultarReferencia(){const ref=refNorm(document.getElementById("referenciaChics").value),v=document.getElementById("varianteChics");coincidencias=ref?datos().filter(p=>p.ref===ref||p.codigo===ref).sort((a,b)=>stockDe(b)-stockDe(a)):[];if(coincidencias.some(p=>stockDe(p)>0)){coincidencias=coincidencias.filter(p=>stockDe(p)>0||!coincidencias.some(q=>q.variante===p.variante&&stockDe(q)>0))}v.replaceChildren();for(const p of coincidencias){const o=document.createElement("option");o.value=p.codigo;o.textContent=p.variante+" · "+(Number(p.precio_venta)>0?dinero(p.precio_venta):"Sin precio")+" · "+stockDe(p)+" disponibles";v.append(o)}document.getElementById("varianteLabel").hidden=coincidencias.length<2;seleccion=coincidencias[0]||null;document.querySelector(".cantidad-input").value=1;actualizar()}
function prepararTarjeta(){const t=document.getElementById("productoChics"),ref=document.getElementById("referenciaChics"),input=t.querySelector(".cantidad-input"),img=t.querySelector(".imagen-contenedor img");const fuentes=[productoChics.imagen,productoChics.imagen.replace(".jpg",".png"),productoChics.imagen.replace(".jpg",".JPG"),productoChics.imagen.replace(".jpg",".PNG"),productoChics.imagen.replace(".jpg",".jpeg"),"imagenes/carta-chics-tradicional.png"];let i=0;img.onerror=()=>{if(++i<fuentes.length){imagenActual=fuentes[i];img.src=imagenActual}else{img.hidden=true;document.getElementById("verCartaChics").disabled=true}};img.onload=()=>{imagenActual=fuentes[i]};const zoom=()=>{const d=document.createElement("dialog");d.style.cssText="max-width:96vw;max-height:94vh;border:0;border-radius:12px;padding:12px;margin:auto;overflow:auto";const close=document.createElement("button");close.textContent="Cerrar";close.style.cssText="display:block;margin:0 0 10px auto;padding:8px 15px";close.onclick=()=>d.close();const im=new Image();im.src=imagenActual;im.alt="Carta Chic’s Fashion";im.style.cssText="display:block;max-width:none;width:100%;min-width:min(700px,85vw);height:auto";const plus=document.createElement("button");plus.textContent="Ampliar / reducir";plus.style.padding="8px";let large=false;plus.onclick=()=>{large=!large;im.style.width=large?"180%":"100%"};d.append(close,plus,im);document.body.append(d);d.addEventListener("close",()=>d.remove(),{once:true});d.showModal()};img.onclick=zoom;document.getElementById("verCartaChics").onclick=zoom;ref.oninput=consultarReferencia;ref.onchange=consultarReferencia;document.getElementById("varianteChics").onchange=e=>{seleccion=coincidencias.find(p=>p.codigo===e.target.value)||null;input.value=1;actualizar()};t.querySelector(".menos").onclick=()=>{input.value=Number(input.value)-1;actualizar()};t.querySelector(".mas").onclick=()=>{input.value=Number(input.value)+1;actualizar()};input.oninput=actualizar;input.onchange=actualizar;t.querySelector(".agregar-pedido").onclick=agregarAlPedido;actualizar()}
async function cargarInventario(){try{const r=await fetch("inventario.json?actualizacion="+Date.now(),{cache:"no-store"});if(!r.ok)throw Error("HTTP");const d=await r.json();if(!d.productos||typeof d.productos!=="object")throw Error("Inválido");inventarioProductos=d.productos;estadoInventario="listo";const l=document.getElementById("tonosChics");for(const ref of [...new Set(datos().filter(p=>stockDe(p)>0&&Number(p.precio_venta)>0).map(p=>p.ref))].sort((a,b)=>a.localeCompare(b,"es",{numeric:true}))){const o=document.createElement("option");o.value=ref;l.append(o)}const q=new URLSearchParams(location.search).get("q");if(q){const p=datos().find(p=>p.codigo===q);document.getElementById("referenciaChics").value=p?.ref||q}consultarReferencia();if(q){const p=coincidencias.find(p=>p.codigo===q);if(p){seleccion=p;document.getElementById("varianteChics").value=p.codigo;actualizar()}}}catch(e){estadoInventario="error";actualizar()}}
function agregarAlPedido(){const p=seleccion,stock=stockDe(p),price=Number(p?.precio_venta);if(!p||stock<=0||!Number.isFinite(price)||price<=0)return mostrarToast("Referencia no disponible.");const t=document.getElementById("productoChics"),input=t.querySelector(".cantidad-input"),carrito=obtenerCarrito(),clave=productoChics.clave+"-"+p.codigo,legacy=productoChics.clave+"-"+p.ref,ex=carrito.find(x=>x.clave===clave),actual=carrito.filter(x=>x.clave===clave||String(x.codigo||"")===p.codigo||x.clave===legacy).reduce((n,x)=>n+(Number(x.cantidad)||0),0),disp=stock-actual;if(disp<=0)return mostrarToast("Ya tienes todas las unidades disponibles.");const cantidad=Math.min(disp,Math.max(1,Math.floor(Number(input.value)||1)));if(ex){ex.cantidad=Number(ex.cantidad)+cantidad;ex.precio=price;ex.imagen=imagenActual}else carrito.push({clave,codigo:p.codigo,nombre:productoChics.nombre+" "+productoChics.ml+(p.variante==="Estándar"?"":" · "+p.variante),referencia:p.ref,precio:price,cantidad,imagen:imagenActual,tipo:"individual"});localStorage.setItem("bellaShopCarrito",JSON.stringify(carrito));mostrarToast("Producto agregado 💕");input.value=1;actualizar()}
crearProducto();cargarInventario();