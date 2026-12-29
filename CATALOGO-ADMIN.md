# BellaShop catálogo dinámico
- Administrador: admin-catalogo.html. Usa la cuenta admin existente de BellaLovers; ninguna clave privilegiada se incluye.
- Fotos nuevas: bucket público bellashop-catalogo; escritura solo por administrador autenticado. Tabla bs_catalog_media con RLS.
- Cada publicación usa código exacto de inventario.json; el inventario y precio siguen siendo Odoo exportado a JSON. No se modifica su origen ni se inventan códigos.
- Nuevos productos: sección adicional de cada categoría compatible; antiguos permanecen intactos. Para reemplazar una foto histórica, indicar su ruta exacta desde raíz; en páginas con visores que usan datos internos, el visor histórico puede seguir usando la foto anterior. Para variantes que comparten código usar identificador distinto.
- Fotos optimizadas WebP con transparencia, máximo 1200 px y 3 MB. El fondo aprobado está en CSS, no incrustado en la foto.
- Publicar/ocultar y reemplazar fotos del administrador no requiere GitHub Pages. Los cambios de diseño o del archivo de inventario todavía requieren el proceso existente.
- No se migran ni borran imágenes históricas. Requiere pruebas de navegador, acceso con la contraseña real y una carga de ejemplo.

- 73 rutas de catálogo conectadas y página de nuevos productos desde inicio.
- Si una petición de publicación termina de forma incierta, la imagen subida se conserva para no romper una posible publicación; revisar archivos huérfanos periódicamente.

- Categorías habilitadas desde el inicio y administración: SPA, Pestañas, Cejas, Decoración, Limas, Depilación, Varios y Promociones. Cada una tiene su página de productos, estado de mantenimiento independiente y carga de fotos desde el administrador. No se cargan productos ni descuentos automáticamente: usan referencias y precios del inventario real.
