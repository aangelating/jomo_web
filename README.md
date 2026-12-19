# jomo_web

Blog personal minimalista de recomendaciones (películas y series, libros, lugares y actividades) para desconectar de las redes sociales. JOMO significa *Joy of Missing Out*: la alegría de desconectar para conectar.

Proyecto de la **PEC 06: Proyecto con IA** (Diseño web). Es la segunda versión de mi proyecto, desarrollada con herramientas de IA y comparada con la versión manual.

- **Diseño en Figma (PEC 3):** [Blog_diseño](https://www.figma.com/design/4GqdOYLePmRHZNHoZLq8Mb/Blog_dise%C3%B1o?node-id=0-1)
- **Repositorio:** https://github.com/aangelating/jomo_web
- **Web publicada:** [Añadir enlace cuando esté publicada]
- **Entrega:** 22 de diciembre de 2026
- **Última actualización:** 19 de diciembre de 2026

## Estado del proyecto

| Página o apartado | Archivo | Estado |
|---|---|---|
| Home | `index.html` | Hecha. Pendiente de algunos ajustes finales contra Figma. |
| Ver (películas y series) | `ver.html` | Hecha |
| Selección de películas | `peliculas_card.html` | Hecha |
| Selección de series | `series_card.html` | Hecha |
| Fichas individuales de películas | `ver_cards_info/` | Hechas |
| Fichas individuales de series | `ver_cards_info/` | Hechas |
| Leer (libros) | `libros.html` | Hecho. Biblioteca y fichas individuales terminadas. |
| Fichas individuales de libros | `leer_cards_info/` | Hechas |
| Explorar (lugares, con mapa) | `lugares.html` | Pendiente |
| JOMO (sobre el blog) | `sobre.html` | Pendiente |

## Tecnologías

- HTML semántico, un solo `h1` por página y uso de `<picture>` para las imágenes.
- CSS plano (sin Sass), con custom properties en `:root` y metodología BEM.
- JavaScript para las interacciones y animaciones de la web.
- Leaflet y OpenStreetMap previstos para el mapa interactivo de la página Explorar.
- Tipografías de Google Fonts: Instrument Serif, Instrument Sans e Inter.
- Imágenes en formatos AVIF, WebP y PNG/JPG, según el recurso.

## Diseño

Los colores y las tipografías se han extraído del diseño de Figma. La paleta definitiva es azul y marfil, no la paleta cálida ni la tipografía Timeless Serif que se plantearon inicialmente.

| Variable | Color | Uso |
|---|---|---|
| `--azul-marca` | `#4A88C4` | Logo, titulares y navegación activa |
| `--azul-claro` | `#70B8FC` | Textos secundarios, acentos y enlaces inactivos |
| `--marfil` | `#FBF7EF` | Fondo de página, cabecera y pie |
| `--blanco` | `#FFFFFF` | Fondo del hero |
| `--azul-oscuro` | `#244F78` | Texto y controles |
| `--negro-puntual` | `#141414` | Uso puntual en las comas del manifiesto |

| Tipografía | Uso |
|---|---|
| Instrument Serif | Marca y titulares |
| Instrument Sans | Texto, menú y etiquetas |
| Inter | Pie, metadatos y newsletter |

**Nota de accesibilidad:** el azul claro (`#70B8FC`) sobre marfil tiene poco contraste. Se mantiene para respetar el diseño original, pero conviene valorarlo en una revisión de accesibilidad.

## Interacciones de la home

- **Imágenes que se mueven con el scroll:** las tres imágenes pequeñas del manifiesto (películas, libros y lugares) se desplazan al hacer scroll y se sitúan sobre los apartados inferiores, que enlazan con otras páginas.
- **Mancha difuminada al pasar el ratón:** aparece una mancha azul por detrás de las imágenes.
- **Texto del footer en bucle:** se mueve de forma continua y se pausa al pasar el ratón.
- **Menú móvil:** se abre y se cierra mediante un botón, y también se cierra con la tecla Escape.
- **Newsletter:** valida el correo electrónico. Todavía no tiene conexión con un servidor, por lo que funciona como demostración.
- **Movimiento reducido:** se respeta la preferencia `prefers-reduced-motion` para desactivar las animaciones cuando el usuario lo solicita en su dispositivo.

## Apartado Ver: películas y series

El apartado Ver permite acceder a una selección de películas y series mediante tarjetas visuales.

- `ver.html` presenta el apartado y permite elegir entre películas y series.
- `peliculas_card.html` muestra las tarjetas de películas.
- `series_card.html` muestra las tarjetas de series.
- Las tarjetas utilizan imágenes en formatos AVIF, WebP y PNG/JPG.
- Cada tarjeta permite acceder a su ficha individual.
- Las fichas individuales comparten una estructura y un diseño común.
- La navegación visual entre películas y series se mantiene también en las fichas, con los botones correspondientes y el título JOMO centrado entre ellos.

Las fichas incluyen información de cada obra, como título, datos principales, sinopsis, valoración y espacio para la opinión personal.

Se han preparado nueve fichas de películas y diez fichas de series.

## Apartado Leer: libros

El apartado Leer está terminado. Incluye una biblioteca de libros y las fichas individuales de información de cada uno.

- `libros.html` contiene la biblioteca de libros.
- La biblioteca permite acceder a las fichas individuales.
- Las fichas mantienen una estructura visual común.
- Se conserva el diseño general del proyecto, con el header, el footer y la navegación del apartado.
- Las imágenes de las portadas se utilizan mediante elementos `<picture>`.
- Las fichas incluyen el título, el autor, los datos principales, una sinopsis y la valoración personal.
- Las fichas individuales están dentro de `leer_cards_info/`.

He preparado las imágenes de las portadas y he añadido las direcciones y rutas de los archivos HTML que he creado para las fichas individuales.

Durante la revisión se corrigieron las rutas relativas de las fichas para que pudieran acceder correctamente al CSS, JavaScript, imágenes y enlaces de navegación desde su subcarpeta.

El apartado Leer queda completado y no tiene tareas pendientes.

## Estructura del repositorio

```text
jomo_web/
├── index.html
├── ver.html
├── peliculas_card.html
├── series_card.html
├── libros.html
├── lugares.html
├── sobre.html
├── ver_cards_info/
│   ├── benjamin_button.html
│   ├── gran_torino.html
│   ├── intocable.html
│   ├── kung_fu_panda.html
│   ├── manostijeras.html
│   ├── mery_max.html
│   ├── the_menu.html
│   ├── razones_odiarte.html
│   ├── vida_bella.html
│   ├── anatomia_grey.html
│   ├── cha_cha_cha.html
│   ├── gilmore.html
│   ├── king_the_land.html
│   ├── kotaro.html
│   ├── modern_family.html
│   ├── omi.html
│   ├── recien_llegados.html
│   ├── this_is_us.html
│   └── treinta_nueve.html
├── leer_cards_info/
│   └── fichas individuales de libros
├── css/
│   └── index.css
├── js/
│   └── index.js
├── media/
│   ├── favicon.svg
│   ├── home_first.png
│   ├── home_second.png
│   ├── film_home.png
│   ├── book_home.png
│   ├── compass_home.png
│   ├── ver/
│   └── leer/
├── prompts/
│   ├── prompt-home.md
│   └── prompt-ficha-informacion.md
├── skills/
│   ├── bem.md
│   ├── css-variables.md
│   ├── html.md
│   ├── responsive.md
│   ├── seo-og.md
│   ├── nombres-archivos.md
│   ├── animacion-scroll.md
│   └── fichas-informacion.md
├── AGENTS.md
├── PLAN.md
├── README.md
├── .gitignore
└── .gitattributes
```

**Nota sobre los archivos compartidos:** el proyecto utiliza `css/index.css` como hoja de estilos común y `js/index.js` como archivo JavaScript común. Las páginas comparten los estilos y comportamientos generales, en lugar de duplicar un CSS y un JS para cada página.

## Organización del trabajo y control del proyecto

El proyecto se desarrolla con ayuda de herramientas de inteligencia artificial, pero las decisiones y el control del trabajo corresponden a la responsable del proyecto.

- **Código:** las IA proponen el código en la conversación. Yo lo reviso, lo adapto y decido qué incorporar al proyecto.
- **Documentación:** creo, modifico y actualizo manualmente los archivos Markdown (`.md`), como `README.md`, `PLAN.md` y `AGENTS.md`. Las IA pueden proponer textos y contenidos para estos documentos.
- **Control de versiones:** realizo manualmente las operaciones de Git, incluidos los commits y los envíos (`push`) al repositorio de GitHub.
- **Decisiones finales:** superviso el proceso, reviso los resultados y decido qué propuestas de la IA se incorporan.

## Herramientas de IA usadas

| Herramienta | Modelo | Para qué la usé |
|---|---|---|
| ChatGPT | GPT-6 | Documentación, revisión del diseño, estructura HTML, CSS, JavaScript, fichas individuales y corrección de rutas relativas. |
| Claude | Sonnet 5.5 | Lectura del diseño de Figma y extracción de sus características visuales. |

El detalle de qué IA trabajó en cada sesión está en `PLAN.md`. Los roles y responsabilidades están descritos en `AGENTS.md`.

## Prompts principales

Los prompts completos y reutilizables están en la carpeta `prompts/`.

- [`prompts/prompt-home.md`](prompts/prompt-home.md): prompt para trabajar en la página de inicio.
- [`prompts/prompt-ficha-informacion.md`](prompts/prompt-ficha-informacion.md): prompt para crear las fichas individuales.

Algunos fragmentos de mis mensajes que más resultado dieron:

- *«No quiero que me toques el código directamente. Pásamelo escrito»*.
- *«Te paso el HTML, corrígelo y pásamelo entero. No me pases trozos. Que sea copiar y pegar»*.
- *«Pásame el CSS entero con root y todo para que el diseño sea exactamente como en la home-a del Figma»*.
- *«El punto quiero que sea una mancha difuminada, no puntitos»*.
- *«Mantener el mismo formato de header y footer en todos los archivos HTML»*.

## Partes generadas con IA

- Estructura inicial del repositorio y documentación (`.gitignore`, `.gitattributes`, `PLAN.md`, `AGENTS.md` y `skills/`).
- Lectura del diseño de Figma para extraer colores, tipografías y estructura.
- Estructura HTML de la home.
- CSS de la home (`css/index.css`): variables, estilos generales, componentes con BEM y diseño responsive.
- JavaScript de la home (`js/index.js`): menú móvil, animaciones de imágenes con el scroll, texto del footer en bucle y validación de la newsletter.
- Apartado Ver: estructura HTML de la página principal, selección de películas y selección de series.
- Fichas individuales de películas y series, siguiendo una estructura común.
- Apartado Leer: biblioteca de libros y fichas individuales de información.
- Corrección de rutas relativas en los HTML de las fichas individuales de libros.
- Organización de las rutas relativas para imágenes y recursos.
- Prompts reutilizables para la home y las fichas de información.

## Cambios hechos manualmente y revisiones

### Lo que detecté y pedí cambiar

- La IA había supuesto la tipografía Timeless Serif. Mi Figma utiliza Instrument Serif, Instrument Sans e Inter, y señalé que había que corregirlo.
- Detecté que la IA cambiaba en distintas ocasiones el formato del header y del footer entre diferentes archivos HTML. Pedí mantener la misma estructura y diseño común en todas las páginas.
- Quise que cada página compartiera una estructura de estilos y scripts, en lugar de tener archivos duplicados.
- Pedí cambiar los puntos del efecto hover por una mancha difuminada.
- Pedí que los archivos de código se entregaran completos, para poder copiarlos, revisarlos y adaptarlos.
- Durante el desarrollo de las fichas, indiqué que los botones visuales de películas y series debían mantenerse y que JOMO tenía que quedar centrado entre ellos.

### Cambios realizados manualmente por mí

- Corregí nombres de carpetas y archivos del repositorio:
  - `promts` → `prompts`.
  - `libos.html` → `libros.html`.
  - `skill` → `skills`.
  - `nombre_archivos.md` → `nombres-archivos.md`.
  - `animaciones_scroll.md` → `animacion-scroll.md`.
  - `agents.md` → `AGENTS.md`.
  - `plan.md` → `PLAN.md`.
- Eliminé el archivo antiguo `js/home.js`.
- Asigné `home_first.png` y `home_second.png` a las dos fotografías del hero.
- Preparé las imágenes de las portadas de los libros.
- Añadí las direcciones y rutas de los archivos HTML que creé para las fichas individuales de los libros.
- Creo y modifico manualmente los archivos de documentación Markdown (`.md`).
- Realizo manualmente los commits y los envíos (`push`) al repositorio.

### Lo que detectó la IA y revisé

- Al leer el Figma, se comprobó que la paleta real era azul y marfil, no la paleta cálida que se había planteado inicialmente.
- En el HTML de la home faltaban los scripts y las fuentes.
- La imagen del libro tenía el `src` vacío (`media/`). Se corrigió en la versión entregada.
- La primera estructura de la home propuesta no coincidía con el frame «HOME - a» y se rehízo.
- En las fichas individuales de libros se detectaron rutas relativas incorrectas. Se revisaron y corrigieron para que los recursos pudieran cargarse desde la carpeta `leer_cards_info/`.

## Comparación con el proyecto manual

Esta sección recoge mi valoración personal del proceso. Debe completarse a partir de la comparación entre las dos versiones del proyecto.

- **Qué ha sido más rápido con IA:** la IA me ha ayudado a generar estructuras HTML y CSS, desarrollar las fichas y avanzar en tareas que habría tenido que realizar manualmente.
- **Qué ha sido más difícil de controlar:** la IA hizo suposiciones sobre el diseño sin haber interpretado correctamente el Figma. Propuso una tipografía y una paleta que no correspondían al diseño real. También cambió varias veces el formato del header y el footer entre diferentes HTML. Fue necesario revisar y corregir esas propuestas.
- **Qué partes del código he tenido que corregir:** he tenido que señalar diferencias en fuentes, colores, rutas, imágenes, scripts y estructura común de las páginas.
- **Qué resultado visual es más fiel al diseño de la PEC 3:** [Completar después de comparar la web con el Figma].
- **Qué he aprendido al comparar ambos procesos:** la IA puede ayudarme a avanzar y resolver dudas, pero necesito entender, revisar y adaptar el código generado. Las decisiones finales de diseño siguen siendo mías.

## Documentación del proceso

- [`PLAN.md`](PLAN.md): historial del proyecto, sesión por sesión.
- [`AGENTS.md`](AGENTS.md): roles de IA que han trabajado en el proyecto y reglas comunes.
- [`skills/`](skills/): reglas y criterios del proyecto (BEM, variables CSS, HTML, responsive, SEO y Open Graph, nombres de archivo, animaciones con scroll y fichas de información).
- [`prompts/`](prompts/): prompts principales utilizados.

## Buenas prácticas aplicadas

- Nombres de archivo sin espacios ni mayúsculas.
- Un solo `h1` por página.
- HTML semántico.
- Metodología BEM en las clases CSS.
- Custom properties para centralizar variables de diseño.
- Sin `!important` y con especificidad baja.
- Unidades relativas (px solo en media queries).
- Imágenes adaptables mediante `<picture>` y formatos optimizados.
- Metaetiquetas SEO, Open Graph y favicon.
- Accesibilidad básica: foco visible, atributos ARIA cuando corresponden y respeto de `prefers-reduced-motion`.

## Cómo ver el proyecto

Abre `index.html` en el navegador o utiliza la extensión Live Server de Visual Studio Code. No necesita instalación de dependencias para visualizar la home.