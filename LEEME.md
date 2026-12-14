# Explorando el Sistema Solar (copia local)

Portal educativo sobre el Sistema Solar para estudiantes de **10 a 12 años** (5.º y 6.º grado). El estudiante vive una misión en 5 pasos (**Aprende → Simula → Practica → Examen → Certificado**), gana estrellas e insignias y termina con un certificado. Astro, la mascota astronauta, lo guía en cada paso.

Exportado desde Google Sites el 13/12/2026 y adaptado para verse bien en computadora, tablet y celular.

Proyecto semestral de Informática Educativa, Universidad de Panamá, 2026. Equipo: Cristóbal Prados, Carlos González, Yohana Baso y Angy Santana.

---

## Cómo abrirlo

**Recomendado: con un servidor local.** En una terminal, dentro de esta carpeta:

```
python -m http.server
```

Luego abre <http://localhost:8000> en el navegador. Para detener el servidor, presiona `Ctrl+C`.

También funciona abriendo `index.html` con doble clic (`file://`), pero algunos navegadores limitan los contenidos incrustados en ese modo.

> Los videos y actividades externas (YouTube, Genially, LearningApps, Lumi, Google Forms) y las fuentes de Google necesitan **conexión a internet**.

---

## Estructura de carpetas

```
explorando-el-sistema-solar/
├── index.html            Inicio
├── aprende.html          Paso 1: Aprende
├── simula.html           Paso 2: Simula
├── practica.html         Paso 3: Practica
├── examen.html           Paso 4: Examen
├── certificado.html      Paso 5: Certificado
├── para-docentes.html    Información para docentes
├── css/
│   └── sitio.css         Cabecera, menú, contenedor y estilos de Astro
├── js/
│   ├── sitio.js          Menú móvil y alto automático de los bloques
│   └── astro.js          Astro, la guía flotante (textos en GUIA)
└── bloques/              Un archivo .html por cada bloque "Incorporar" del sitio
```

---

## Páginas y bloques

Cada página muestra sus bloques en orden con iframes (`<iframe class="bloque">`). Los bloques se llaman `página-NN.html`: el `01` es siempre la cabecera con Astro y el último es siempre el pie de página.

| Página | Bloques | Contenido |
|---|---|---|
| Inicio | `index-01` a `03` | Bienvenida, a quién va dirigido, los 5 objetivos y el camino de la misión |
| Aprende | `aprende-01` a `07` | Presentación de la misión, video de YouTube, guía interactiva de Genially y tarjetas de repaso (el Sol, planetas rocosos y gigantes, otros cuerpos, movimientos de la Tierra y fases de la Luna) |
| Simula | `simula-01` a `05` | 3 simulaciones con 3 niveles cada una: **Las órbitas**, **Tamaños, viajes y peso** y **Tierra, Luna y Sol** |
| Practica | `practica-01` a `03` | 4 retos de LearningApps con insignias: ordenar los planetas, unir planeta y dato, mito o realidad, y crucigrama |
| Examen | `examen-01` a `03` | Examen de Lumi de 10 preguntas (2 por tema) y generador del certificado |
| Certificado | `certificado-01` a `04` | Generador del certificado (PNG o PDF) y autoevaluación anónima en Google Forms |
| Para docentes | `para-docentes-01` a `04` | Propósito, gamificación, seguridad, accesibilidad, diagrama de conectividad, privacidad y créditos |

El estudiante aprueba el examen con **7 o más respuestas correctas**. El nombre que escribe para el certificado solo se usa en su pantalla: no se guarda ni se envía.

---

## Cómo funciona

### Alto automático de los bloques
Cada bloque tiene al final un pequeño script que avisa su altura a la página con `postMessage`. `js/sitio.js` recibe ese aviso y ajusta el iframe para que el contenido se vea completo, **sin barras de scroll propias**. Si el contenido cambia (por ejemplo, al avanzar de nivel en una simulación o al generar el certificado), el iframe crece o se encoge solo.

La altura escrita en el atributo `style` de cada iframe solo se usa mientras el bloque carga.

### Menú
En pantallas de **menos de 760px** los enlaces del menú se esconden y aparece el botón **☰**, que los muestra en una lista vertical. La cabecera queda fija arriba al hacer scroll.

### Astro, la guía flotante
`js/astro.js` muestra a Astro en la esquina inferior derecha con un globo que explica qué hacer en cada actividad:

- **Siguiente ▶ / ◀ Anterior** cambian de paso y llevan la página hasta esa actividad.
- Al bajar por la página, el globo cambia solo según la actividad que está en pantalla.
- El último paso de cada página tiene un botón para ir al siguiente paso de la misión.
- **✕** minimiza a Astro; al tocarlo se vuelve a abrir. El navegador recuerda si se dejó minimizado.

### Diseño adaptable (responsive)
- El contenido ocupa hasta 1200px de ancho en computadora y todo el ancho en celular.
- Las cabeceras de cada página (`*-01`) apilan a Astro y su globo en pantallas pequeñas.
- El video de `aprende-03` mantiene la proporción 16:9.
- El diagrama de conectividad de `para-docentes-03` se desliza horizontalmente en celular para que el texto siga legible.

---

## Cómo hacer cambios

### Cambiar lo que dice Astro
Edita el objeto `GUIA` al inicio de `js/astro.js`. Cada página tiene una lista de pasos:

```js
{bloque:1, titulo:'Mira el video', texto:'Toca <b>▶</b> para reproducirlo...'}
```

- `bloque`: número del iframe en la página, empezando en **0** (0 = la cabecera).
- `titulo` y `texto`: lo que se muestra en el globo. El texto acepta `<b>` para resaltar.
- El último paso puede llevar `siguiente:{texto:'Ir a Simula →', href:'simula.html'}`.

### Cambiar o agregar un bloque
1. Edita el archivo en `bloques/`, o crea uno nuevo.
2. Si es un bloque nuevo, copia al final el script de altura de cualquier otro bloque (la línea que contiene `bloqueAltura`) y agrega su `<iframe class="bloque" ...>` en la página.
3. Si Astro debe explicarlo, agrega su paso en `GUIA`. Si el bloque queda en medio de la página, revisa los números de `bloque` de los pasos que van después.

### Versión de los archivos (`?v=4`)
Los enlaces de las páginas a CSS, JS y bloques terminan en `?v=4`. Sirve para que el navegador no muestre copias viejas guardadas. **Si cambias un bloque, el CSS o el JS, sube ese número en las 7 páginas** (por ejemplo a `?v=5`). Para hacerlo de una vez desde la terminal:

```
sed -i 's/?v=4/?v=5/g' *.html
```

---

## Solución de problemas

| Problema | Qué hacer |
|---|---|
| Se ven cambios viejos, cuadros cortados o con barras de scroll | Recarga con **Ctrl+Shift+R** y revisa que subiste la versión `?v=` |
| Un video o actividad no aparece | Revisa la conexión a internet; algunos bloques tienen un enlace para abrir la actividad en una pestaña nueva |
| Astro no aparece | Revisa que la página tenga `<script src="js/astro.js?v=4" defer>` y que su nombre esté en `GUIA` |
| El menú ☰ no abre | Revisa que la página cargue `js/sitio.js` |

---

## Notas
- El logo original del sitio de Google Sites no se incluyó; en su lugar se usa 🪐.
- Los bloques conservan el código HTML original de Google Sites, salvo el script de altura y los ajustes de responsive descritos arriba. Si los vuelves a pegar en Google Sites, Google les pone una altura fija, así que en celular podrían verse cortados.
- Datos del contenido: NASA Solar System Exploration (science.nasa.gov).
