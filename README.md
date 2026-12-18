# jomo_web

Blog personal minimalista de recomendaciones (películas y series, libros, lugares y actividades) para desconectar de las redes sociales. JOMO significa *Joy of Missing Out*: la alegría de desconectar para conectar.

Proyecto de la **PEC 06: Proyecto con IA** (Diseño web). Es la segunda versión de mi proyecto, desarrollada con herramientas de IA y comparada con la versión manual.

- **Diseño en Figma (PEC 3):** https://www.figma.com/design/4GqdOYLePmRHZNHoZLq8Mb/Blog_dise%C3%B1o?node-id=0-1
- **Repositorio:** [PEGAR ENLACE DE GITHUB]
- **Web publicada:** [PEGAR ENLACE SI LA PUBLICO]
- **Entrega:** 22 de diciembre de 2026
- **Última actualización:** 18 de diciembre de 2026

## Estado del proyecto

| Página | Archivo | Estado |
|---|---|---|
| Home | `index.html` | Hecha (pendiente de revisión final contra el Figma) |
| Ver (películas y series) | `peliculas.html` | [Pendiente / Hecha] |
| Leer (libros) | `libros.html` | [Pendiente / Hecha] |
| Explorar (lugares, con mapa) | `lugares.html` | [Pendiente / Hecha] |
| JOMO (sobre el blog) | `sobre.html` | [Pendiente / Hecha] |
| Fichas individuales | `fichas/` | [Pendiente / Hecha] |

## Tecnologías

- HTML semántico, un solo `h1` por página, `<picture>` para las imágenes.
- CSS plano (sin Sass) con custom properties en `:root`, metodología BEM, sin `!important` y con unidades relativas (`px` solo en media queries).
- JavaScript sin librerías para las interacciones de la home.
- Mapa interactivo con Leaflet y OpenStreetMap (página Explorar, [pendiente]).
- Tipografías de Google Fonts: Instrument Serif, Instrument Sans e Inter.

## Diseño

Colores y tipografías leídos del Figma (no son la paleta cálida ni la fuente Timeless Serif que se plantearon al inicio del proyecto):

| Variable | Color | Uso |
|---|---|---|
| `--azul-marca` | `#4A88C4` | Logo, titulares, navegación activa |
| `--azul-claro` | `#70B8FC` | Textos secundarios, acentos, enlaces inactivos |
| `--marfil` | `#FBF7EF` | Fondo de página, cabecera y pie |
| `--blanco` | `#FFFFFF` | Fondo del hero |
| `--azul-oscuro` | `#244F78` | Texto y controles |
| `--negro-puntual` | `#141414` | Solo las comas del manifiesto |

| Tipografía | Uso |
|---|---|
| Instrument Serif | Marca y titulares |
| Instrument Sans | Texto, menú y etiquetas |
| Inter | Pie, metadatos y newsletter |

**Nota de accesibilidad:** el azul claro (`#70B8FC`) sobre marfil tiene poco contraste. Respeta el diseño original, pero conviene valorarlo en una revisión posterior.

## Interacciones de la home

- **Imágenes que bajan con el scroll:** las tres imágenes pequeñas del manifiesto (peli, leer, explorar) se mueven al hacer scroll y se colocan sobre los apartados de abajo, que son enlaces a otras páginas.
- **Mancha difuminada al pasar el ratón:** aparece una mancha azul marca por detrás de las imágenes PNG.
- **Texto del footer en bucle:** baja de forma continua y se pausa al pasar el ratón.
- **Menú móvil:** se abre y cierra con un botón, y se cierra con la tecla Escape.
- **Newsletter:** valida el correo. Todavía no hay servidor, así que solo es una demostración.
- Se respeta `prefers-reduced-motion`: con movimiento reducido las animaciones se desactivan.

## Estructura del repositorio

```
jomo_web/
├── index.html
├── peliculas.html        [pendiente]
├── libros.html           [pendiente]
├── lugares.html          [pendiente]
├── sobre.html            [pendiente]
├── fichas/               [pendiente]
├── css/
│   └── index.css
├── js/
│   └── index.js
├── media/ home_first.png, home_second.png, film_home.png, book_home.png,compass_home.png
├── prompts/
│   └── prompt-home.md
├── skills/
│   ├── bem.md
│   ├── css-variables.md
│   ├── html.md
│   ├── responsive.md
│   ├── seo-og.md
│   ├── nombres-archivos.md
│   └── animacion-scroll.md
├── AGENTS.md
├── PLAN.md
├── README.md
├── .gitignore
└── .gitattributes
```

Cada página tiene su propio CSS y su propio JS, con el mismo nombre que el HTML (`index.html`, `index.css`, `index.js`).

## Herramientas de IA usadas

| Herramienta | Modelo | Para qué la usé |
|---|---|---|
| [Nombre de la IA] | [Modelo] | [Ej.: estructura del repositorio, documentación, HTML, CSS y JS de la home] |
| [Nombre de la IA] | [Modelo] | [Rellenar] |

El detalle de qué IA trabajó en cada sesión está en `PLAN.md` y los roles en `AGENTS.md`.

## Prompts principales

El prompt completo para reconstruir la home está en [`prompts/prompt-home.md`](prompts/prompt-home.md). Fragmentos de mis mensajes que más resultado dieron:

- *"No quiero que me toques el código directamente. Pásamelo escrito."*
- *"Te paso el html, corrígelo y pásamelo entero. No me pases trozos. Que sea copiar y pegar."*
- *"Pásame el css entero con root y todo para que el diseño sea exactamente como en la home-a del Figma."*
- *"El punto quiero que sea una mancha difuminada, no puntitos."*
- [Añade aquí los prompts de las próximas páginas]

## Partes generadas con IA

- Estructura del repositorio y documentación inicial (`.gitignore`, `.gitattributes`, `PLAN.md`, `AGENTS.md`, `skills/`).
- Estructura HTML de la home.
- CSS de la home (`css/index.css`): variables, base, componentes en BEM y responsive.
- JavaScript de la home (`js/index.js`): animación de imágenes con el scroll, menú móvil, footer en bucle y validación de la newsletter.
- Lectura del Figma para extraer colores, tipografías y medidas.
- Borrador del prompt reutilizable (`prompts/prompt-home.md`).
- [Añadir las partes de las próximas sesiones]

## Cambios hechos manualmente

**Lo que detecté yo al revisar:**
- La IA había supuesto la tipografía Timeless Serif. Mi Figma usa Instrument Serif, Instrument Sans e Inter, y lo señalé.
- Quise que cada página tuviera un único CSS y un único JS, con nombres iguales al HTML.
- Pedí cambiar los puntos del hover por una mancha difuminada.
- Pedí que los archivos se entregaran enteros, para copiar y pegar, sin trozos.
- [Anotar aquí lo que revises y retoques tú: tamaños, espacios, textos, alt del banner...]

**Lo que detectó la IA y revisé:**
- Al leer el Figma, la IA encontró que la paleta real era azul y marfil, no la cálida que yo había indicado al principio.
- En mi HTML faltaban los `<script>` y las fuentes, y la imagen del libro tenía el `src` vacío (`media/`). Se corrigió en la versión entregada.
- La estructura de la home propuesta al inicio no coincidía con el frame "HOME - a" y se rehízo.
- [Anotar si compruebas más cosas]

## Comparación con el proyecto manual

> Borrador: sustituye o amplía con tu propia experiencia. La rúbrica pide tu valoración crítica, no la de la IA.

- **Qué ha sido más rápido con IA:** [Ej.: montar la estructura del repositorio, la documentación y la primera versión del código de la home]
- **Qué ha sido más difícil de controlar:** la IA suponía el diseño sin leerlo. Inventó una tipografía y una paleta que no eran las del Figma, y la primera estructura de la home tampoco coincidía con el diseño. Solo mejoró cuando pudo leer el Figma real. [Añadir más]
- **Qué partes del código he tenido que corregir:** [Rellenar: fuentes y paleta, rutas de imágenes, `src` vacío, scripts que faltaban, y lo que retoques]
- **Qué resultado visual es más fiel al diseño de la PEC 3:** [Rellenar tras comparar la web con el Figma]
- **Qué he aprendido al comparar ambos procesos:** [Rellenar. Ideas de partida: la IA acelera, pero hay que darle el diseño real; entender el código es lo que permite revisarlo]

## Documentación del proceso

- [`PLAN.md`](PLAN.md): historial completo del proyecto, sesión por sesión.
- [`AGENTS.md`](AGENTS.md): roles de IA que han trabajado en el proyecto.
- [`skills/`](skills/): ajustes y reglas que cumple el proyecto (BEM, variables CSS, HTML, responsive, SEO y Open Graph, nombres de archivo y animación con scroll).
- [`prompts/`](prompts/): prompts principales usados.

## Buenas prácticas aplicadas

- Nombres de archivo sin espacios, mayúsculas ni números.
- Un solo `h1` por página.
- Metaetiquetas Open Graph y favicon.
- BEM en las clases CSS y custom properties para colores, fuentes y tamaños.
- Sin `!important` y con especificidad baja.
- Unidades relativas (`px` solo en media queries).
- Accesibilidad básica: foco visible, `aria-expanded` en el menú y respeto de `prefers-reduced-motion`.

## Cómo ver el proyecto

Abre `index.html` en el navegador, o usa la extensión Live Server de VS Code. No necesita instalación.