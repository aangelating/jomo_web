# jomo_web

Blog personal minimalista de recomendaciones (películas y series, libros, lugares y actividades) para desconectar de las redes sociales. JOMO significa *Joy of Missing Out*: la alegría de desconectar para conectar.

Proyecto de la **PEC 06: Proyecto con IA** (Diseño web). Es la segunda versión de mi proyecto, desarrollada con herramientas de IA y comparada con la versión manual.

- **Diseño en Figma (PEC 3):** [Blog_diseño](https://www.figma.com/design/4GqdOYLePmRHZNHoZLq8Mb/Blog_dise%C3%B1o?node-id=0-1&t=C7CNw8EYnha9PWyx-1)
- **Repositorio:** https://github.com/aangelating/jomo_web
- **Web publicada:** [Añadir enlace cuando esté publicada]
- **Entrega:** 22 de diciembre de 2026
- **Última actualización:** 20 de diciembre de 2026

## Estado del proyecto

| Página o apartado | Archivo | Estado |
|---|---|---|
| Home | `index.html` | Hecha. Pendiente de revisión contra Figma (posición del texto del footer y tamaños), completar el `alt` de la primera foto del hero y completar URL de Open Graph. Revisión responsive iniciada. |
| Ver (películas y series) | `ver.html` | Hecha. Pendiente de revisión visual final. |
| Selección de películas | `peliculas_card.html` | Hecha. Pendiente de revisar el footer común (`footer__marca` debe ser un `<p>`). |
| Selección de series | `series_card.html` | Hecha. Pendiente de aplicar la corrección del favicon (`media/favicon_jomo.svg`) y revisar el footer común (`footer__marca` debe ser un `<p>`). |
| Fichas individuales de películas | `ver_cards_info/` | Hechas. Pendiente de revisión visual. |
| Fichas individuales de series | `ver_cards_info/` | Hechas. Pendiente de revisión visual. |
| Leer (libros) | `libros.html` | Hecho. Pendiente de revisión visual final. |
| Fichas individuales de libros | `leer_cards_info/` | En revisión. Algunas fichas se han revisado y corregido; quedan otras por revisar. |
| Explorar (mapa general) | `lugares.html` | Desarrollado. Tiene un mapa general con chinchetas a España, Japón y Reino Unido. |
| Explorar (mapas por país) | `lugares/españa.html`, `lugares/japon.html`, `lugares/reino_unido.html` | Desarrollados. Cada mapa tiene una sola chincheta activa para esta entrega: Bilbao, Kyoto y Oxford. |
| Fichas individuales de lugares | `lugares/españa/bilbao.html`, `lugares/japon/kyoto.html`, `lugares/reino_unido/oxford.html` | Preparadas y pendientes de revisión visual. Kyoto necesita comprobar la clase modificadora de la ficha. |
| JOMO | `jomo.html` | Desarrollado. Incluye la libreta interactiva, el formulario de contacto y la newsletter. Pendiente de revisión visual y responsive. |

## Tecnologías

- HTML semántico, un solo `h1` por página y uso de `<picture>` para las imágenes.
- CSS plano (sin Sass), con custom properties en `:root` y metodología BEM.
- JavaScript para las interacciones y animaciones de la web.
- Leaflet y OpenStreetMap estaban previstos en la planificación para el mapa interactivo. La implementación actual de Explorar utiliza mapas en imagen y chinchetas con enlaces.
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
- La navegación visual entre películas y series se mantiene también en las fichas.

Las fichas incluyen información de cada obra, como título, datos principales, sinopsis, valoración y espacio para la opinión personal.

Se han preparado nueve fichas de películas y diez fichas de series.

## Apartado Leer: libros

El apartado Leer incluye una biblioteca de libros y las fichas individuales de información de cada uno.

- `libros.html` contiene la biblioteca de libros.
- La biblioteca permite acceder a las fichas individuales.
- Las fichas mantienen una estructura visual común.
- Se conserva el diseño general del proyecto, con el header, el footer y la navegación del apartado.
- Las imágenes de las portadas se utilizan mediante elementos `<picture>`.
- Las fichas incluyen el título, el autor, los datos principales, una sinopsis y la valoración personal.
- Las fichas individuales están dentro de `leer_cards_info/`.

He preparado las imágenes de las portadas y he añadido las direcciones y rutas de los archivos HTML que he creado para las fichas individuales.

Durante la revisión se corrigieron las rutas relativas de las fichas para que pudieran acceder correctamente al CSS, JavaScript, imágenes y enlaces de navegación desde su subcarpeta.

### Revisión de las fichas individuales

También he utilizado Claude para revisar y corregir algunas fichas de información de los libros.

Las fichas en las que se han realizado correcciones son:

- `alquimista.html`
- `archivos_disney.html`
- `biblioteca.html` (La biblioteca de la medianoche)
- `canciones_paula.html`

Queda pendiente revisar las demás fichas para comprobar que mantienen la estructura, el diseño y las rutas correctas.

## Apartado Explorar: lugares

El apartado Explorar permite descubrir lugares a través de un mapa general y mapas de cada país.

- `lugares.html` muestra el mapa general y enlaza a España, Japón y Reino Unido.
- `lugares/españa.html`, `lugares/japon.html` y `lugares/reino_unido.html` muestran el mapa de cada país.
- Para esta entrega habrá una sola chincheta activa por país:
  - España: Bilbao.
  - Japón: Kyoto.
  - Reino Unido: Oxford.
- Las fichas individuales preparadas son `lugares/españa/bilbao.html`, `lugares/japon/kyoto.html` y `lugares/reino_unido/oxford.html`.
- No se desarrollarán fichas de otras ciudades para esta entrega.

Las fichas de lugar mantienen:

- Header y footer comunes.
- Encabezado con JOMO y subtítulo «Joy of Missing Out, desconectar para conectar».
- Botón/enlace para volver a Explorar.
- Imagen mediante `<picture>` con AVIF, WebP y PNG.
- Tarjeta de información con la estructura de ficha de viaje.

Queda pendiente revisar visualmente las tres fichas y comprobar que Kyoto utiliza la clase modificadora correspondiente, igual que las otras fichas de lugar.

## Apartado JOMO

El apartado JOMO se encuentra en `jomo.html` y presenta el concepto del blog mediante una libreta interactiva y dos formularios.

### Libreta interactiva

La libreta utiliza cuatro imágenes, preparadas en formatos AVIF, WebP y JPG:

- Cubierta.
- Página A.
- Página B.
- Contraportada.

Al hacer clic en la libreta se pasa de una imagen a la siguiente. La cubierta tiene una animación de salida con un ligero desplazamiento hacia la izquierda; el resto de las páginas cambia mediante una transición de opacidad.

### Formulario de contacto y newsletter

- **Formulario de contacto:** incluye los campos Nombre, Correo y Mensaje, junto con el botón Enviar.
- **Newsletter:** reutiliza las clases y la estructura de la newsletter de la home.

El apartado está desarrollado, pero queda pendiente comprobar visualmente su comportamiento y adaptación a diferentes tamaños de pantalla.

## Revisión responsive

El 20 de diciembre se ha iniciado la revisión responsive de la página de inicio.

El primer ajuste planteado es mostrar los tres apartados principales en una fila horizontal en móvil, en lugar de colocarlos en columna:

- Películas y series.
- Leer.
- Explorar.

Se ha preparado una primera propuesta de CSS para distribuirlos en tres columnas y reducir el tamaño de las imágenes.

**Estado:** pendiente de comprobación y ajuste visual. La revisión responsive continuará paso a paso con el resto de los elementos y páginas.

## Estructura del repositorio

```text
jomo_web/
├── index.html
├── ver.html
├── peliculas_card.html
├── series_card.html
├── libros.html
├── lugares.html
├── jomo.html
├── lugares/
│   ├── españa.html
│   ├── japon.html
│   ├── reino_unido.html
│   ├── españa/
│   │   └── bilbao.html
│   ├── japon/
│   │   └── kyoto.html
│   └── reino_unido/
│       └── oxford.html
├── ver_cards_info/
│   ├── anatomia_grey.html
│   ├── benjamis_button.html
│   ├── cha_cha_cha.html
│   ├── gilmor.html
│   ├── gran_torino.html
│   ├── intocable.html
│   ├── king_the_land.html
│   ├── kotaro.html
│   ├── kung_fu_panda.html
│   ├── manostijeras.html
│   ├── mery_max.html
│   ├── modern_family.html
│   ├── oni.html
│   ├── razones_odiarte.html
│   ├── recien_llegados.html
│   ├── the_menu.html
│   ├── this_is_us.html
│   ├── treinta_nueve.html
│   └── vida_bella.html
├── leer_cards_info/
│   ├── alquimista.html
│   ├── archivos_disney.html
│   ├── biblioteca.html
│   ├── canciones_paula.html
│   ├── chocolate.html
│   ├── lista_deseos.html
│   ├── luna.html
│   ├── pixar.html
│   ├── principito.html
│   └── voz_dormida.html
├── css/
│   └── index.css
├── js/
│   ├── index.js
│   ├── biblioteca.js
│   ├── peliculas_cards.js
│   ├── series_cards.js
│   └── jomo.js
├── media/
│   ├── favicon_jomo.svg
│   ├── home_first.png
│   ├── home_second.png
│   ├── film_home.png
│   ├── book_home.png
│   ├── compass_home.png
│   ├── explorar/
│   ├── leer/
│   ├── sobre/
│   └── ver/
├── prompts/
│   ├── prompt-ficha-informacion.md
│   ├── prompt-home.md
│   ├── promt-bilbao.md
│   └── promt-leer.md
├── skills/
│   ├── animacion-scroll.md
│   ├── bem.md
│   ├── css-variables.md
│   ├── ficha-libros.md
│   ├── fichas-informacion.md
│   ├── fichas-lugares.md
│   ├── html.md
│   ├── nombres-archivos.md
│   ├── responsive.md
│   ├── rutas-relativas.md
│   └── seo-og.md
├── AGENTS.md
├── PLAN.md
├── README.md
├── .gitignore
└── .gitattributes
```

**Nota sobre los archivos compartidos:** el proyecto utiliza `css/index.css` como hoja de estilos común y `js/index.js` como archivo JavaScript común. Algunas páginas también cargan scripts específicos, como `biblioteca.js`, `peliculas_cards.js`, `series_cards.js` y `jomo.js`. Conviene revisar cuáles se mantienen en la versión final.

El archivo antiguo `js/home.js` se eliminó porque estaba vacío.

## Organización del trabajo y control del proyecto

El proyecto se desarrolla con ayuda de herramientas de inteligencia artificial, pero las decisiones y el control del trabajo corresponden a la responsable del proyecto.

- **Código:** las IA proponen el código en la conversación. Yo lo reviso, lo adapto y decido qué incorporar al proyecto.
- **Documentación:** creo, modifico y actualizo manualmente los archivos Markdown (`.md`), como `README.md`, `PLAN.md` y `AGENTS.md`. Las IA pueden proponer textos y contenidos para estos documentos.
- **Control de versiones:** realizo manualmente las operaciones de Git, incluidos los commits y los envíos (`push`) al repositorio de GitHub.
- **Decisiones finales:** superviso el proceso, reviso los resultados y decido qué propuestas de la IA se incorporan.

## Herramientas de IA usadas

| Herramienta | Modelo | Para qué la usé |
|---|---|---|
| ChatGPT | GPT-6 | Documentación, revisión del diseño, estructura HTML, CSS, JavaScript, fichas individuales, corrección de rutas relativas y trabajo de los apartados Explorar y JOMO. |
| Claude | Sonnet 5.5 | Lectura del diseño de Figma y extracción de sus características visuales. |
| Claude | Modelo no especificado en esta revisión | Revisión y corrección de algunas fichas individuales de libros del apartado Leer. |
| OpenCode | Big Pickle | Revisión técnica del repositorio (estado de Git, rutas, favicon, estructura HTML/CSS) y propuesta de correcciones/documentación. No modificó archivos ni hizo commits. |

El detalle de qué IA trabajó en cada sesión está en `PLAN.md`. Los roles y responsabilidades están descritos en `AGENTS.md`.

## Prompts principales

Los prompts completos y reutilizables están en la carpeta `prompts/`.

- [prompt-home.md](prompts/prompt-home.md): prompt para trabajar en la página de inicio.
- [prompt-ficha-informacion.md](prompts/prompt-ficha-informacion.md): prompt para crear las fichas individuales.
- [promt-bilbao.md](prompts/promt-bilbao.md): prompt utilizado para la ficha de Bilbao y el trabajo de Explorar.
- [promt-leer.md](prompts/promt-leer.md): prompt utilizado para el apartado Leer.

Algunos fragmentos de mis mensajes que más resultado dieron:

- *«No quiero que me toques el código directamente. Pásamelo escrito»*.
- *«Te paso el HTML, corrígelo y pásamelo entero. No me pases trozos»*.
- *«Pásame el CSS entero con root para que el diseño sea exactamente como en la home-a del Figma»*.
- *«Mantener el mismo formato de header y footer en todos los archivos HTML»*.

Frases mías que me han funcionado en esta fase:

- *«NO modifiques ningún archivo, aunque tengas acceso a la carpeta: entrégamelo todo escrito en el chat»*.
- *«Basa la documentación solo en lo que se ha hecho y en lo que te cuento. No inventes cambios, fechas ni decisiones»*.
- *«Usa la plantilla de Bilbao y conserva la estructura, el header, el footer y las clases. Cambia únicamente los datos específicos de cada lugar»*.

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
- Revisión y corrección de algunas fichas de libros con Claude.
- Organización de las rutas relativas para imágenes y recursos.
- Revisión de los HTML del proyecto y del apartado Explorar (ChatGPT GPT-6).
- Propuesta de estructura HTML para las fichas de Bilbao y Kyoto, utilizando una plantilla común.
- Revisión técnica del repositorio con OpenCode (Big Pickle): comprobación de rutas, favicon, `h1` y coherencia de fichas de Explorar.
- Desarrollo del apartado JOMO: libreta interactiva, formulario de contacto y newsletter.
- Propuestas de ajustes responsive para la home.
- Prompts reutilizables para la home y las fichas de información.

## Cambios hechos manualmente y revisiones

### Lo que detecté y pedí cambiar

- Detecté que la IA había supuesto la tipografía Timeless Serif. Mi Figma utiliza Instrument Serif, Instrument Sans e Inter, y pedí corregirlo.
- Detecté que la IA cambiaba en distintas ocasiones el formato del header y del footer entre diferentes archivos HTML. Pedí mantener la misma estructura y diseño común en todas las páginas.
- Pedí que cada página compartiera una estructura de estilos y scripts, en lugar de tener archivos duplicados.
- Pedí cambiar los puntos del efecto hover por una mancha difuminada.
- Pedí que los archivos de código se entregaran completos, para poder copiarlos, revisarlos y adaptarlos.
- Durante el desarrollo de las fichas, pedí mantener los botones visuales de películas y series y que JOMO quedara centrado entre ellos.
- Pedí mantener las imágenes en `<picture>` con AVIF, WebP y PNG/JPG.

### Lo que detectó la IA y revisé

- Al leer el Figma, se comprobó que la paleta real era azul y marfil, no la paleta cálida que se había planteado inicialmente.
- En el HTML de la home faltaban los scripts y las fuentes.
- La imagen del libro tenía el `src` vacío (`media/`). Se corrigió en la versión entregada.
- La primera estructura de la home propuesta no coincidía con el frame «HOME - a» y se rehízo.
- En las fichas individuales de libros se detectaron rutas relativas incorrectas. Se revisaron y corrigieron para que los recursos pudieran cargarse desde `leer_cards_info/`.
- Durante la revisión posterior con Claude se corrigieron algunas fichas de libros. Queda pendiente comprobar las demás.
- En la revisión del 20 de diciembre (OpenCode / Big Pickle), se detectó que `series_card.html` mantiene el favicon antiguo, que `lugares/japon/kyoto.html` necesita comprobar la clase modificadora de ficha, que `peliculas_card.html` y `series_card.html` usan `footer__marca` como enlace y que `skills/rutas-relativas.md` tenía un ejemplo de ruta que no coincide con la ubicación real de `lugares/bilbao.html`.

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
- Añadí manualmente JOMO y su subtítulo en las fichas de lugares, utilizando las clases comunes del apartado Explorar para mantener el centrado.
- Añadí manualmente clases específicas a los elementos `<picture>` para facilitar la adaptación individual de las imágenes.
- Añadí manualmente el favicon en las páginas que fui revisando.
- Ajusté manualmente la estructura y algunos aspectos visuales del formulario de contacto del apartado JOMO.
- Agrupé el título y el texto del formulario dentro de `.sobre__formulario--texto`.
- Ajusté visualmente el tamaño de las páginas de la libreta.
- Creo y modifico manualmente los archivos de documentación Markdown (`.md`).
- Realizo manualmente los commits y los envíos (`push`) al repositorio.

## Comparación con el proyecto manual

Esta sección recoge mi valoración personal del proceso. La completaré y revisaré al final del proyecto.

- **Qué ha sido más rápido con IA:** he podido preparar estructuras HTML, fichas y propuestas de corrección con más rapidez que haciéndolo todo desde cero. También me ha ayudado a revisar rutas y a detectar errores repetidos.
- **Qué ha sido más difícil de controlar:** la IA ha hecho suposiciones que no coincidían con mi diseño de Figma y ha cambiado formatos entre páginas (por ejemplo, header/footer o rutas). También he tenido que revisar con cuidado el código para no perder coherencia visual.
- **Qué partes del código he tenido que corregir:** he tenido que corregir o revisar tipografías, colores, rutas relativas, favicon, estructura común de páginas, clases de fichas y nombres de archivos.
- **Qué resultado visual es más fiel al diseño de la PEC 3:** [PENDIENTE DE COMPLETAR después de comparar la web con el Figma].
- **Qué he aprendido al comparar ambos procesos:** la IA me ayuda a avanzar y a resolver dudas, pero no sustituye mi criterio. Necesito entender el código, comprobar el resultado y decidir yo qué cambios se incorporan.

## Documentación del proceso

- [PLAN.md](PLAN.md): historial del proyecto, sesión por sesión.
- [AGENTS.md](AGENTS.md): roles de IA que han trabajado en el proyecto y reglas comunes.
- [`skills/`](skills/): reglas y criterios del proyecto (BEM, variables CSS, HTML, responsive, SEO y Open Graph, nombres de archivo, animaciones con scroll y fichas).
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

Abre `index.html` en el navegador o utiliza la extensión Live Server de Visual Studio Code. No necesita instalación de dependencias para visualizar la web.