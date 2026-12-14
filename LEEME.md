# Explorando el Sistema Solar (copia local)

Exportado desde Google Sites el 13/12/2026.

- Cada página del sitio es un archivo .html en esta carpeta (index.html = Inicio).
- Cada bloque "Incorporar" del sitio está en bloques/ con su código HTML original (salvo los ajustes de responsive indicados abajo).
- Las páginas los muestran con iframes. Cada bloque avisa su altura (script al final del archivo) y js/sitio.js ajusta el iframe para que no tenga barra de scroll propia. Astro, la guía flotante, está en js/astro.js: sus textos se editan en GUIA; funciona tanto con servidor local como abriendo los archivos con doble clic. La altura del atributo style solo se usa mientras carga. Los enlaces llevan ?v=4 para que el navegador no use copias viejas: si cambias un bloque, el CSS o el JS, sube ese número en las páginas.
- Ajustes de responsive hechos sobre los bloques originales: las cabeceras (*-01) se apilan en pantallas pequeñas en vez de reducirse con zoom, el video de aprende-03 mantiene proporción 16:9 y el diagrama de para-docentes-03 se desliza horizontalmente en celular.
- El estilo de la cabecera y el menú está en css/sitio.css; en pantallas de menos de 760px el menú se abre con el botón ☰ (el logo original del sitio no se incluyó).
- Los recursos externos (Google Fonts, YouTube, Genially, LearningApps, Lumi, Google Docs) necesitan conexión a internet.
- Para que todo funcione bien, ábrelo con un servidor local, por ejemplo: python -m http.server  (y entra a http://localhost:8000).
