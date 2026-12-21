# jomo_web

Blog personal minimalista de recomendaciones (películas y series, libros, lugares y actividades) para desconectar de las redes sociales. JOMO significa *Joy of Missing Out*: la alegría de desconectar para conectar.

Proyecto de la **PEC 06: Proyecto con IA** (Diseño web). Es la segunda versión de mi proyecto, desarrollada con herramientas de IA y comparada con la versión manual.

- **Diseño en Figma (PEC 3):** [Blog_diseño](https://www.figma.com/design/4GqdOYLePmRHZNHoZLq8Mb/Blog_dise%C3%B1o?node-id=0-1&t=C7CNw8EYnha9PWyx-1)
- **Repositorio:** https://github.com/aangelating/jomo_web
- **Web publicada:** https://jomo-zeta.vercel.app/
- **Entrega:** 22 de diciembre de 2026
- **Última actualización:** 21 de diciembre de 2026

## Estado del proyecto

Todas las páginas están desarrolladas y revisadas. El proyecto, el código y la documentación se han completado el 21 de diciembre de 2026. Se han realizado las auditorías de HTML, CSS, JavaScript, responsive, documentación, Git, Open Graph y recursos, además de la comparación visual final con Figma. La auditoría global de la PEC 06 está finalizada y el proyecto queda con la auditoría y documentación finalizadas.

| Página o apartado | Archivo | Estado |
|---|---|---|
| Home | `index.html` | Desarrollada y revisada. Auditorías de HTML, JavaScript y recursos sin errores abiertos. Comparación visual con Figma PEC 3 realizada. |
| Ver (películas y series) | `ver.html` | Desarrollada. |
| Selección de películas | `peliculas_card.html` | Desarrollada. |
| Selección de series | `series_card.html` | Desarrollada. |
| Fichas individuales de películas | `ver_cards_info/` | Desarrolladas (9 fichas). |
| Fichas individuales de series | `ver_cards_info/` | Desarrolladas (10 fichas). |
| Leer (libros) | `libros.html` | Desarrollada. La biblioteca incluye movimiento automático y arrastre con ratón en el código actual. |
| Fichas individuales de libros | `leer_cards_info/` | Desarrolladas (10 fichas). Cuatro se revisaron y corrigieron con Claude; todas pasaron la auditoría de rutas y navegación con OpenCode. |
| Explorar (mapa general) | `lugares.html` | Desarrollado. Mapa general con chinchetas a España, Japón y Reino Unido. |
| Explorar (mapas por país) | `lugares/espana.html`, `lugares/japon.html`, `lugares/reino_unido.html` | Desarrollados. Cada mapa tiene una sola chincheta activa para esta entrega: Bilbao, Kyoto y Oxford. |
| Fichas individuales de lugares | `lugares/bilbao.html`, `lugares/kyoto.html`, `lugares/oxford.html` | Desarrolladas. Las tres utilizan la estructura común de ficha de viaje. |
| JOMO | `jomo.html` | Desarrollada. Incluye la libreta interactiva, el formulario de contacto y la newsletter. |

## Auditorías y revisiones recientes

- El 20 de diciembre se realizaron las fases de HTML y navegación, CSS/JavaScript/responsive, documentación y Git/entrega.
- También se revisó Open Graph en las 42 páginas. Se corrigieron 12 direcciones, 5 títulos y 2 imágenes señaladas.
- El 21 de diciembre se revisaron los 5 archivos JavaScript, las 42 páginas HTML y todos los recursos de `media/`.
- Resultado de la auditoría de recursos: 553 referencias locales revisadas, 0 rotas; 141 elementos `<picture>` con orden AVIF → WebP → PNG/JPG; 42 favicons correctos; 42 imágenes Open Graph/Twitter con respuesta HTTP 200; fuentes externas con respuesta HTTP 200.
- Las imágenes con `loading="lazy"` de libros, películas y series cargan al entrar en pantalla.
- Los hallazgos responsive de la revisión estática fueron descartados por la responsable después de comprobarlos en móvil real y en escritorio. No se han modificado reglas responsive desde entonces.
- El 21 de diciembre se comprobó el estado real de las ocho propuestas de Claude. Las propuestas 1, 2, 3, 4, 5 y 8 están presentes en el código; la propuesta 6 no se documenta como cambio aplicado y la propuesta 7 no se incorporó tal como se propuso. La responsable ha realizado las comprobaciones visuales y funcionales correspondientes y ha decidido conservar los ajustes finales.

## Tecnologías

- HTML semántico, un solo `h1` por página y uso de `<picture>` para las imágenes.
- CSS plano (sin Sass), con custom properties en `:root` y metodología BEM.
- JavaScript para las interacciones y animaciones de la web.
- Los mapas de Explorar son imágenes con chinchetas que enlazan a otras páginas. Se planteó usar Leaflet y OpenStreetMap, pero se descartó.
- Tipografías de Google Fonts: Instrument Serif, Instrument Sans e Inter.
- Iconos de Remixicon.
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

Ajustes tipográficos aplicados y verificados en la revisión final:

- `--tracking-serif: -0.0157em`.
- `--tracking-sans: -0.03em`.
- `--interlineado-manifiesto: 1.1`.

**Nota de accesibilidad:** el azul claro (`#70B8FC`) sobre marfil tiene poco contraste. Se mantiene para respetar el diseño original, pero conviene valorarlo en una revisión de accesibilidad.

## Interacciones de la home

- **Imágenes que se mueven con el scroll:** en escritorio, las tres imágenes pequeñas del manifiesto (películas, libros y lugares) se desplazan al hacer scroll y se sitúan sobre los apartados inferiores, que enlazan con otras páginas. En móvil permanecen en su sitio y aparecen copias en los apartados inferiores.
- **Mancha difuminada al pasar el ratón:** aparece una mancha azul por detrás de las imágenes.
- **Texto del footer en bucle:** se mueve de forma continua y se pausa al pasar el ratón.
- **Menú móvil:** se abre y se cierra mediante un botón, y también se cierra con la tecla Escape.
- **Newsletter:** valida el correo electrónico. Todavía no tiene conexión con un servidor, por lo que funciona como demostración.
- **Movimiento reducido:** los archivos JavaScript y CSS contemplan la preferencia `prefers-reduced-motion` en la home, el footer, la biblioteca de Leer y la libreta de JOMO.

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
- El código actual incluye movimiento automático, duplicado de portadas para el bucle infinito y arrastre con ratón. Si se ha arrastrado, no se abre la ficha.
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

Las demás fichas se comprobaron después con la auditoría de rutas y navegación hecha con OpenCode (Big Pickle).

## Apartado Explorar: lugares

El apartado Explorar permite descubrir lugares a través de un mapa general y mapas de cada país.

- `lugares.html` muestra el mapa general y enlaza a España, Japón y Reino Unido.
- `lugares/espana.html`, `lugares/japon.html` y `lugares/reino_unido.html` muestran el mapa de cada país.
- Para esta entrega hay una sola chincheta activa por país:
  - España: Bilbao.
  - Japón: Kyoto.
  - Reino Unido: Oxford.
- Las fichas individuales son `lugares/bilbao.html`, `lugares/kyoto.html` y `lugares/oxford.html`.
- No se desarrollan fichas de otras ciudades para esta entrega.

Las fichas de lugar mantienen:

- Header y footer comunes.
- Encabezado con JOMO y subtítulo «Joy of Missing Out, desconectar para conectar».
- Botón/enlace para volver a Explorar.
- Imagen mediante `<picture>` con AVIF, WebP y JPG.
- Tarjeta de información con la estructura de ficha de viaje.

Nota de seguimiento: la propuesta del 21 de diciembre de quitar el contenedor anidado `.lugares__mapa` en los mapas de Japón y Reino Unido no se incorporó tal cual. Las posiciones finales de las chinchetas de Kyoto y Oxford se revisaron visualmente y se conservaron según la decisión de la responsable.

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

- **Formulario de contacto:** incluye los campos Nombre, Correo y Mensaje, junto con el botón Enviar. Todavía no está conectado a ningún servidor, por lo que funciona como demostración de diseño.
- **Newsletter:** reutiliza las clases y la estructura de la newsletter de la home. Valida el correo y también es una demostración.

La presentación usa la clase `.jomo__presentacion`, con fondo blanco y el mismo tratamiento de título y subtítulo que el resto de las páginas.

## Revisión responsive

El 20 de diciembre se revisó la adaptación de la home a móvil y escritorio.

- Los tres apartados principales (Películas y series, Leer y Explorar) se muestran en una fila horizontal en móvil.
- Los apartados de escritorio y de móvil son dos versiones distintas, y el CSS decide cuál se ve.
- En escritorio, las imágenes del manifiesto se mueven con el scroll. En móvil se quedan en su sitio y aparecen copias en los apartados.
- Se redujo el tamaño de la newsletter y del texto del footer en pantallas pequeñas, y se ajustó el espacio de las carátulas de películas y series.

La responsable comprobó visualmente los cambios en móvil real y en escritorio, incluida una comprobación a 1222 × 793 px. Los hallazgos señalados por la revisión estática —tamaños táctiles, solapes, desbordamientos y puntos de ruptura— no se han reproducido y se han descartado. No se modifica el responsive sin confirmación visual de la responsable.

## Estado de las propuestas del 21 de diciembre

- Están presentes en los archivos el cálculo del scroll en `js/index.js`, el hero centrado en `css/index.css`, el arrastre de la biblioteca en `js/biblioteca.js`, el fondo blanco de `.jomo__presentacion`, las variables `--arriba-titulo` y `--tamano-titulo`, y el ajuste final de `.ver-cards__contenido`.
- La propuesta de «CSS más limpio» no se documenta como cambio aplicado. Sí se ha comprobado que hay 0 `!important`, 0 `px` fuera de media queries y 0 colores hex fuera de `:root`/media queries.
- La propuesta de quitar el contenedor anidado `.lugares__mapa` en los mapas de Japón y Reino Unido no se incorporó tal cual.
- Los bloques finales de CSS para títulos y mapas se solapan. Se conservan según la decisión de la responsable, sin dar por unificados.
- Las posiciones nuevas de las chinchetas de Kyoto y Oxford son estimadas y no tienen una comprobación visual documentada en esta entrega.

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
│   ├── espana.html
│   ├── japon.html
│   ├── reino_unido.html
│   ├── bilbao.html
│   ├── kyoto.html
│   └── oxford.html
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
│   ├── jomo/
│   ├── leer/
│   └── ver/
├── prompts/
│   ├── prompt-ficha-informacion.md
│   ├── prompt-home.md
│   ├── prompt-bilbao.md
│   ├── prompt-jomo.md
│   └── prompt-leer.md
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

**Nota sobre los archivos compartidos:** el proyecto utiliza `css/index.css` como hoja de estilos común y `js/index.js` como archivo JavaScript común. Algunas páginas también cargan scripts específicos: `biblioteca.js` (libros), `peliculas_cards.js` y `series_cards.js` (selección de películas y series) y `jomo.js` (JOMO).

El archivo antiguo `js/home.js` se eliminó porque estaba vacío.

## Organización del trabajo y control del proyecto

El proyecto se desarrolla con ayuda de herramientas de inteligencia artificial, pero las decisiones y el control del trabajo corresponden a la responsable del proyecto.

- **Código:** las IA me proporcionan propuestas y código en la conversación, pero no escriben ni modifican directamente los archivos del proyecto. Yo copio manualmente el código en Visual Studio Code, lo reviso, lo adapto y decido qué incorporar.
- **Documentación:** creo, modifico y actualizo manualmente los archivos Markdown (`.md`), como `README.md`, `PLAN.md` y `AGENTS.md`. Las IA pueden proponer textos y contenidos para estos documentos.
- **Control de versiones:** realizo manualmente las operaciones de Git, incluidos los commits y los envíos (`push`) al repositorio de GitHub.
- **Decisiones finales:** superviso el proceso, reviso los resultados y decido qué propuestas de la IA se incorporan. No doy por aplicada una corrección solo porque se haya recomendado.

## Herramientas de IA usadas

| Herramienta | Modelo | Para qué la usé |
|---|---|---|
| ChatGPT | GPT-6 | Documentación, revisión del diseño, estructura HTML, CSS, JavaScript, fichas individuales, corrección de rutas relativas, apartados Explorar y JOMO y ajustes responsive de la home. |
| Claude | Sonnet 5.5 | Lectura del diseño de Figma y extracción de sus características visuales, revisión y corrección de algunas fichas de libros, preparación y revisión de la auditoría final y propuestas de código del 21 de diciembre. |
| OpenCode | Big Pickle | Auditoría en solo lectura: HTML y navegación, CSS, JavaScript, responsive, documentación, Git, Open Graph y recursos. No modificó archivos ni hizo commits. |

El detalle de qué IA trabajó en cada sesión está en `PLAN.md`. Los roles y responsabilidades están descritos en `AGENTS.md`.

## Prompts principales

Los prompts completos y reutilizables están en la carpeta `prompts/`.

- [prompt-home.md](prompts/prompt-home.md): prompt para trabajar en la página de inicio.
- [prompt-ficha-informacion.md](prompts/prompt-ficha-informacion.md): prompt para crear las fichas individuales.
- [prompt-bilbao.md](prompts/prompt-bilbao.md): prompt utilizado para la ficha de Bilbao y el trabajo de Explorar.
- [prompt-leer.md](prompts/prompt-leer.md): prompt utilizado para el apartado Leer.
- [prompt-jomo.md](prompts/prompt-jomo.md): prompt utilizado para el apartado JOMO.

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
- Desarrollo del apartado JOMO: libreta interactiva, formulario de contacto y newsletter.
- Propuestas de ajustes responsive para la home, incluida la versión móvil de los apartados.
- Propuestas de código del 21 de diciembre para el cálculo del scroll de la home, el arrastre de la biblioteca y el tratamiento de títulos y presentación.
- Prompts reutilizables para la home, las fichas de información y los demás apartados.
- Auditoría de calidad del proyecto con OpenCode (Big Pickle), en solo lectura, y preparación de los mensajes y revisión de sus respuestas con Claude.
- Auditoría de JavaScript y recursos del 21 de diciembre con OpenCode (Big Pickle).

## Cambios hechos manualmente y revisiones

### Lo que detecté y pedí cambiar

- Detecté que la IA había supuesto la tipografía Timeless Serif. Mi Figma utiliza Instrument Serif, Instrument Sans e Inter, y pedí corregirlo.
- Detecté que la IA cambiaba en distintas ocasiones el formato del header y del footer entre diferentes archivos HTML. Pedí mantener la misma estructura y diseño común en todas las páginas.
- Pedí que cada página compartiera una estructura de estilos y scripts, en lugar de tener archivos duplicados.
- Pedí cambiar los puntos del efecto hover por una mancha difuminada.
- Pedí que los archivos de código se entregaran completos, para poder copiarlos, revisarlos y adaptarlos.
- Durante el desarrollo de las fichas, pedí mantener los botones visuales de películas y series y que JOMO quedara centrado entre ellos.
- Pedí mantener las imágenes en `<picture>` con AVIF, WebP y PNG/JPG.
- Pedí que no se marcara como probado lo que solo se había revisado en el código.

### Lo que detectó la IA y revisé

- Al leer el Figma, se comprobó que la paleta real era azul y marfil, no la paleta cálida que se había planteado inicialmente.
- En el HTML de la home faltaban los scripts y las fuentes.
- La imagen del libro tenía el `src` vacío (`media/`). Se corrigió en la versión entregada.
- La primera estructura de la home propuesta no coincidía con el frame «HOME - a» y se rehízo.
- En las fichas individuales de libros se detectaron rutas relativas incorrectas. Se revisaron y corrigieron para que los recursos pudieran cargarse desde `leer_cards_info/`.
- La auditoría con OpenCode (Big Pickle) detectó fallos que corregí yo:
  - Las 19 fichas de `ver_cards_info/` tenían dos `h1`. Ahora tienen uno.
  - El footer no era igual en todas las páginas. Ahora lo es.
  - Cinco imágenes estaban enlazadas como `.jpg` y los archivos reales eran `.jpeg`.
  - El `alt` de la imagen del hero era un texto provisional.
  - El `aria-label` del menú no era igual en todas las páginas.
  - `series_card.html` mantenía el favicon antiguo, `peliculas_card.html` y `series_card.html` usaban `footer__marca` como enlace, y la ficha de Kyoto no tenía la clase de ficha de viaje.
- La auditoría marcó también un fallo que no lo era: el favicon correcto es `media/favicon_jomo.svg`. El contexto que le di a la IA decía `.jpg` por error.

### Cambios realizados manualmente por mí

- Corregí nombres de carpetas y archivos del repositorio:
  - `prompts` → `prompts`.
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
- Agrupé el título y el texto del formulario dentro de `.jomo__formulario--texto`.
- Ajusté visualmente el tamaño de las páginas de la libreta.
- Apliqué manualmente los cambios de la revisión responsive de la home y los comprobé en móvil y escritorio.
- Corregí los `h1` duplicados, el footer, las rutas `.jpeg`, el `alt` del hero y el `aria-label` del menú tras la auditoría.
- Apliqué `--tracking-serif: -0.0157em`, `--tracking-sans: -0.03em` y `--interlineado-manifiesto: 1.1`.
- Eliminé `nav__item` y `ver-cards__categoria--activo`, y conservé `aria-current="page"`.
- Actualicé `README.md`, `PLAN.md`, `AGENTS.md` y `skills/` después de las auditorías.
- Creo y modifico manualmente los archivos de documentación Markdown (`.md`).
- Realizo manualmente los commits y los envíos (`push`) al repositorio.

## Comparación con el proyecto manual

Esta sección recoge mi valoración personal del proceso y la comparación final entre la versión desarrollada con IA y el proyecto manual.

- **Qué ha sido más rápido con IA:** he podido preparar estructuras HTML, fichas y propuestas de corrección con más rapidez que haciéndolo todo desde cero. También me ha ayudado a revisar rutas y a detectar errores repetidos.
- **Qué ha sido más difícil de controlar:** la IA ha hecho suposiciones que no coincidían con mi diseño de Figma y ha cambiado formatos entre páginas (por ejemplo, header/footer o rutas). También he tenido que revisar con cuidado el código para no perder coherencia visual.
- **Qué partes del código he tenido que corregir:** he tenido que corregir o revisar tipografías, colores, rutas relativas, favicon, estructura común de páginas, clases de fichas y nombres de archivos.
- **Qué resultado visual es más fiel al diseño de la PEC 3:** - **Qué resultado visual es más fiel al diseño de la PEC 3:** la web se ha mantenido aproximadamente al 90 % con el diseño de Figma. Se han modificado algunas partes visuales por decisión propia y no de la IA, con el objetivo de mejorar su aspecto y apariencia. La versión manual conserva una relación más directa con el diseño original, mientras que esta versión incorpora ajustes visuales decididos durante el desarrollo.
- **Qué he aprendido al comparar ambos procesos:** la IA me ayuda a avanzar y a resolver dudas, pero no sustituye mi criterio. Necesito entender el código, comprobar el resultado y decidir yo qué cambios se incorporan.

## Documentación del proceso

- [PLAN.md](PLAN.md): historial del proyecto, sesión por sesión.
- [AGENTS.md](AGENTS.md): roles de IA que han trabajado en el proyecto y reglas comunes.
- [`skills/`](skills/): reglas y criterios del proyecto (BEM, variables CSS, HTML, responsive, SEO y Open Graph, nombres de archivo, animaciones con scroll y fichas).
- [`prompts/`](prompts/): prompts principales utilizados.

## Buenas prácticas aplicadas

- Nombres de archivo sin espacios, sin tildes y en minúsculas (salvo `README.md`, `PLAN.md` y `AGENTS.md`).
- Un solo `h1` por página.
- HTML semántico.
- Metodología BEM en las clases CSS.
- Custom properties para centralizar variables de diseño.
- Sin `!important` y con especificidad baja.
- Unidades relativas (px solo en media queries).
- Imágenes adaptables mediante `<picture>` y formatos optimizados.
- Metaetiquetas SEO, Open Graph y favicon en todas las páginas. Las etiquetas de Open Graph utilizan la dirección real de la web publicada.
- Accesibilidad básica: foco visible, atributos ARIA cuando corresponden y respeto de `prefers-reduced-motion` en las animaciones principales.
- Comprobación del 21 de diciembre: 0 `!important`, 0 `px` fuera de media queries y 0 colores hex fuera de `:root`/media queries.

## Limitaciones conocidas

- La newsletter y el formulario de contacto son demostraciones: no envían datos a ningún servidor. El formulario de contacto no muestra una confirmación propia porque esa decisión se ha mantenido para la entrega.
- La paleta se mantiene fiel al Figma aunque el azul claro tiene poco contraste sobre marfil.
- No se han comprobado visualmente las tarjetas de Open Graph en redes sociales.
- Los bloques finales de CSS para títulos y mapas pueden unificarse en una revisión posterior; por ahora se conservan según la decisión de la responsable.

## Cómo ver el proyecto

Abre `index.html` en el navegador o utiliza la extensión Live Server de Visual Studio Code. No necesita instalación de dependencias. Hace falta conexión a internet para cargar las fuentes y los iconos.