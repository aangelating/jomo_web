# PLAN.md: historial del proyecto

Registro de todo lo que se ha hecho, en orden. Se actualiza al final de cada sesión.

## Datos del proyecto

- **Proyecto:** jomo_web, blog personal minimalista de recomendaciones
- **Asignatura:** Diseño web, PEC 06 (proyecto con IA)
- **Entrega:** 22 de diciembre de 2026
- **Última actualización de la documentación:** 21 de diciembre de 2026
- **Diseño en Figma:** [https://www.figma.com/design/4GqdOYLePmRHZNHoZLq8Mb/Blog_dise%C3%B1o?node-id=0-1&t=fAv18TbPaaaVSN5n-1](https://www.figma.com/design/4GqdOYLePmRHZNHoZLq8Mb/Blog_dise%C3%B1o?node-id=0-1&t=fAv18TbPaaaVSN5n-1)
- **Repositorio:** [https://github.com/aangelating/jomo_web](https://github.com/aangelating/jomo_web)
- **Web publicada:** https://jomo-zeta.vercel.app/

## Decisiones tomadas

| Decisión | Motivo |
| --- | --- |
| CSS plano con custom properties (sin Sass) | Más fácil de entender y revisar sin experiencia previa |
| Metodología BEM | Requisito del proyecto, clases predecibles |
| Paleta azul/marfil (#4A88C4, #70B8FC, #FBF7EF, #FFFFFF, #244F78) | Es la del Figma real. La paleta cálida inicial era un error del contexto |
| Fuentes Instrument Serif, Instrument Sans e Inter (Google Fonts) | Son las del Figma. Timeless Serif descartada |
| Un CSS y un JS compartidos se utiliza una hoja de estilos compartida (`css/index.css`) para mantener la coherencia visual entre todas las páginas. JavaScript se organiza en un archivo común (`js/index.js`) para las funcionalidades compartidas y archivos específicos (`js/jomo.js`, `js/series_cards.js`, `js/biblioteca.js` y `js/peliculas_cards.js`) para las interacciones propias de determinadas páginas. Esta organización permite reutilizar código y mantener separadas las funcionalidades específicas. |
| Imágenes en `media/` dentro de elementos `<picture>` | Requisito mío; permite utilizar distintos formatos de imagen |
| Mapas en imagen con chinchetas que enlazan a cada país y ciudad | Se planteó Leaflet + OpenStreetMap, pero se descartó. La solución implementada es más sencilla y encaja con el diseño |
| Mantener el mismo header y footer en todas las páginas | Para conservar una estructura visual común y evitar diferencias entre archivos HTML |
| Gestión manual de documentación y Git | Yo creo y modifico los archivos `.md` y realizo manualmente los commits y los envíos al repositorio |
| Fichas de lugares en Explorar | Las fichas de Bilbao, Kyoto y Oxford mantienen encabezado JOMO centrado, `section.ficha.ficha--viaje` y estilos específicos limitados para no afectar a otras fichas |
| Ajustes tipográficos finales | `--tracking-serif: -0.0157em`, `--tracking-sans: -0.03em` y `--interlineado-manifiesto: 1.1`, aplicados y verificados |
| Conservar `aria-current="page"` | Es el estado accesible correcto; se eliminaron `nav__item` y `ver-cards__categoria--activo` |
| No modificar responsive sin confirmación visual | La comprobación de la responsable en móvil real y escritorio prevalece sobre los hallazgos estáticos |
| Formulario de contacto como demostración | No envía datos ni muestra confirmación propia; se decide mantener así para la entrega |
| Conservar duplicados `film_home.*` / `film_ver.*` | Se decide no tocarlos; no suponen un error de carga |
| Bloques finales de CSS para títulos y mapas | Se pueden mantener para el ejercicio; se anota la posibilidad de unificarlos en una revisión posterior |
| Optimizar JPG de Explorar | Se han reducido los JPG de Bilbao, Kyoto y Oxford en la entrega final |

## Plan por sesiones

- [x] Sesión 1: base del repositorio (Git, documentación)
- [x] Sesión 2: sistema de diseño (variables, base, header y footer)
- [x] Sesión 3: Inicio y componente tarjeta
- [x] Sesión 4: Películas y series, Libros y fichas
- [x] Sesión 5: Lugares con mapas en imagen y chinchetas
- [x] Sesión 6: JOMO, animaciones, menú móvil y responsive
- [x] Publicación de la web en Vercel y conexión con GitHub.
- [x] Open Graph: revisar y confirmar las URL, los títulos y las imágenes señaladas en la auditoría.
- [x] Auditorías de HTML, CSS, JavaScript, responsive, documentación, Git y recursos.
- [x] Incorporar manualmente la documentación propuesta el 21 de diciembre.
- [x] Revisión manual final y comparación visual con Figma.
- [x] Commit previo a la auditoría final.
- [x] Auditoría global final de la PEC 06.

## Historial

> **Nota:** este historial recoge lo que se hizo en cada sesión tal como ocurrió. Algunos nombres cambiaron después: `sobre.html` pasó a `jomo.html`, `lugares/españa/bilbao.html` pasó a `lugares/bilbao.html`, y la ficha `biblioteca_medianoche` corresponde al archivo `leer_cards_info/biblioteca.html`. Leaflet se descartó y los mapas son imágenes con chinchetas.

### Sesión 1: 18 de diciembre de 2026

- **IA usada:** Claude Sonnet 5.5.
- **Qué se hizo:**
  - Creación de `.gitignore`, `.gitattributes`, `PLAN.md`, `AGENTS.md`, `skills/` y esqueleto del README.
  - Primera versión de la home con CSS y JS en archivos separados.
  - Lectura del Figma real (HOME - a).
  - Creación de un nuevo `index.html`, `index.css` (con `:root`) e `index.js`.
  - Desarrollo de la animación de imágenes con scroll, puntos al hover, footer en bucle, menú móvil y newsletter.
- **Revisado y cambiado por mí:**
  - La IA supuso Timeless Serif y una paleta cálida que no estaban en mi Figma. Lo corregí aportando las fuentes reales.
  - Detecté y corregí nombres mal escritos (`prompts`, `libos.html`).
  - Renombré `skill` a `skills`.
  - Eliminé el `home.js` antiguo.
  - Asigné `home_first.png` y `home_second.png` a las dos fotos del hero.

### Sesión 2: 19 de diciembre de 2026

**IA utilizada:** ChatGPT — GPT-6.
**Hora de finalización:** 14:00.

#### Qué se hizo

He terminado el apartado «Ver», con sus páginas de películas y series y las fichas individuales de información.

He preparado las fichas de las nueve películas y las diez series. Todas siguen una misma estructura visual y utilizan el diseño de ficha que ya habíamos definido.

Las fichas mantienen:

- El header y el footer comunes del proyecto.
- El título JOMO en la zona central.
- La navegación visual entre películas y series.
- La imagen de cada película o serie mediante `<picture>`.
- Los datos principales de cada obra.
- La sinopsis.
- La valoración personal mediante estrellas.

Las imágenes de las fichas se encuentran en:

- `media/ver/peliculas/info/`
- `media/ver/series/series_card/`

Las páginas individuales están dentro de `ver_cards_info/` y utilizan rutas relativas para acceder a los recursos compartidos.

#### Revisado y cambiado por mí

- La estructura inicial de navegación no reproducía completamente el diseño de Figma.
- Faltaba el título JOMO en el centro de la navegación entre películas y series.
- No quería un enlace de vuelta adicional. Quería conservar los botones visuales de películas y series de la página anterior.
- El tamaño inicial del título de la ficha era demasiado grande.

#### Ajustes incorporados a mi versión

- He mantenido la navegación de películas y series dentro de las fichas.
- He incorporado JOMO en el centro de esa navegación.
- He conservado el header y el footer del resto del proyecto.
- He organizado las imágenes de las fichas en sus carpetas correspondientes.
- He mantenido la estructura HTML común para las fichas de películas y series.

#### Pendiente al finalizar esa sesión

En ese momento quedaban por revisar las rutas relativas, las proporciones visuales, las opiniones personales y algunos ajustes de la home, además de crear las páginas que faltaban. Estas tareas se fueron revisando durante el desarrollo posterior.

### Sesión 3: 19 de diciembre de 2026

**IA utilizada:** ChatGPT — GPT-6.
**Hora de finalización:** 17:00.

#### Trabajo realizado

He terminado el apartado Leer, que incluye:

- La biblioteca de libros.
- Las tarjetas de información de los libros.
- Las fichas individuales de cada libro.

También se ha realizado una revisión de los archivos HTML de las fichas individuales para corregir las rutas relativas de los recursos.

#### Errores detectados por mí

- La IA supuso que la tipografía utilizada en el diseño era Timeless Serif. Sin embargo, mi diseño de Figma utiliza Instrument Serif, Instrument Sans e Inter.
- Detecté que la IA cambiaba en distintas ocasiones el formato del header y del footer entre diferentes archivos HTML. Tuve que señalar que ambos debían mantener la misma estructura y diseño común en todas las páginas.

#### Errores detectados por la IA y revisados por mí

Al revisar el diseño real de Figma se detectaron varias diferencias respecto al contexto inicial:

- La paleta real utiliza azul y marfil, no los tonos cálidos que se habían supuesto inicialmente.
- En mi HTML faltaban los scripts y las fuentes.
- La imagen del libro tenía el atributo `src` vacío.

#### Cambios realizados manualmente por mí

- He preparado las imágenes de las portadas de los libros para utilizarlas en el apartado Leer.
- He añadido las direcciones y rutas de los archivos HTML que he creado para las fichas individuales de los libros.

#### Cambios de diseño que solicité

- Sustituir los puntos del efecto hover por una mancha difuminada.
- Mantener un único archivo CSS y un único archivo JS compartidos para todo el proyecto.
- Recibir los archivos completos para poder copiarlos, revisarlos y adaptarlos.
- Mantener el mismo formato de header y footer en todos los archivos HTML, sin introducir cambios de estructura o diseño entre páginas.

#### Correcciones realizadas con IA

- He utilizado ChatGPT para revisar las rutas relativas de los HTML de las fichas individuales de los libros.
- Se han corregido las rutas que apuntaban a una ubicación incorrecta de los recursos.
- Se han adaptado las rutas del CSS, JavaScript, imágenes y enlaces a otras páginas para que funcionen desde la carpeta `leer_cards_info/`.
- Se ha mantenido la estructura de las fichas, sin modificar su diseño ni el contenido de los libros.

#### Correcciones realizadas manualmente en el repositorio

He corregido los siguientes nombres:

- `prompts` → `prompts`
- `libos.html` → `libros.html`
- `skill` → `skills`
- `nombre_archivos.md` → `nombres-archivos.md`
- `animaciones_scroll.md` → `animacion-scroll.md`
- `agents.md` → `AGENTS.md`
- `plan.md` → `PLAN.md`

También he eliminado el archivo antiguo `js/home.js` y he asignado `home_first.png` y `home_second.png` a las dos fotografías del hero.

#### Gestión manual de documentación y control de versiones

La documentación Markdown (`.md`) es responsabilidad mía. Creo, modifico y actualizo manualmente archivos como `README.md`, `PLAN.md` y `AGENTS.md`. Las IA pueden proponer textos y contenidos, pero yo decido qué incorporar.

También realizo manualmente las operaciones de Git, incluidos los commits y los envíos (`push`) al repositorio de GitHub. Las IA pueden proporcionarme los comandos y explicarme cómo utilizarlos, pero no realizan estas operaciones.

#### Estado al finalizar la sesión

El apartado Leer está terminado. La biblioteca y las fichas individuales de información de los libros están completadas. También se han corregido las rutas relativas de los HTML de las fichas.

No quedan tareas pendientes en este apartado.

### Sesión 4: 19 de diciembre de 2026

**IA utilizadas:** ChatGPT — GPT-6 y Claude Sonnet 5.5.
**Hora de finalización:** 22:00.

#### Trabajo realizado

He terminado el apartado Explorar y la preparación de las imágenes de `media/` para las tarjetas de información.

Durante esta sesión he trabajado en la ficha individual de Bilbao, tomando como referencia la estructura HTML de las fichas de libros.

La ficha de Bilbao mantiene:

- El header y el footer comunes del proyecto.
- El título central JOMO.
- El subtítulo «Joy of Missing Out, desconectar para conectar».
- La imagen principal de Bilbao.
- La información de la ciudad.
- Los apartados «Sitios que visitar» y «Sitios donde comer».

También he preparado una propuesta de distribución para los contenidos de la ficha:

- Imagen en el lado izquierdo.
- Información en el lado derecho.
- Nombre de la ciudad como título.
- País Vasco como subtítulo más pequeño y azul.
- Textos justificados.
- Dos columnas para los lugares que visitar y los sitios donde comer.
- Una línea fina azul para separar ambas columnas.

Además, he utilizado Claude para revisar y corregir algunos detalles de las fichas de información de los libros ubicadas en `leer_cards_info/`.

Las fichas revisadas hasta ahora son:

- `alquimista`
- `archivos_disney`
- `biblioteca_medianoche`
- `canciones_paula`

Las demás fichas se comprobaron después con las auditorías de rutas y navegación de OpenCode.

#### Errores detectados por mí

- Detecté que la primera propuesta de la imagen de navegación no respetaba el sistema de imágenes del proyecto.
- Señalé que todas las imágenes debían mantener el elemento `<picture>` con sus tres formatos: AVIF, WebP y PNG.
- Corregí la ubicación de la imagen de navegación para que utilizara la carpeta `media/explorar/`.

#### Cambios realizados manualmente por mí

- He actualizado la ruta de la imagen de navegación a `media/explorar/`.
- He incorporado los formatos AVIF, WebP y PNG para la imagen de navegación.
- He revisado el HTML de Bilbao y he proporcionado la versión actualizada sobre la que continuar trabajando.
- He mantenido las rutas de las imágenes de Bilbao dentro de `media/explorar/españa/`.

#### Cambios de diseño que solicité

- Mantener el header y el footer iguales a los del resto de páginas.
- Mantener JOMO y su subtítulo central.
- Separar visualmente «Bilbao» y «País Vasco».
- Mostrar «País Vasco» más pequeño y en azul.
- Justificar los textos normalmente.
- Colocar «Sitios que visitar» y «Sitios donde comer» en dos columnas.
- Separar los apartados mediante una línea fina del azul del proyecto.
- Hacer más grande la imagen lateral.
- Ampliar únicamente los contenedores de los lugares, sin agrandar el resto de la información.

#### Correcciones y propuestas realizadas con ChatGPT

- Se ha preparado el HTML de la ficha de Bilbao.
- Se han adaptado las rutas relativas al archivo `lugares/españa/bilbao.html`.
- Se han propuesto estilos CSS específicos para la ficha de lugares.
- Se ha propuesto una distribución en dos columnas para los apartados de lugares.
- Se ha propuesto una adaptación responsive para pantallas pequeñas.
- Se ha propuesto ampliar la anchura de los contenedores de los lugares sin modificar el tamaño de la imagen ni de la introducción.

#### Correcciones realizadas con Claude

- Se han revisado y corregido algunos detalles de las fichas individuales de libros de `leer_cards_info/`.
- Las fichas corregidas hasta ahora son `alquimista`, `archivos_disney`, `biblioteca_medianoche` y `canciones_paula`.
- Queda pendiente revisar el resto de las fichas.

#### Estado al finalizar la sesión

He terminado el apartado Explorar y la preparación de las imágenes de `media/` para las tarjetas de información.

La ficha de Bilbao tiene preparada su estructura HTML y una primera propuesta de estilos CSS. Queda revisar visualmente los tamaños y la distribución de los contenedores para confirmar que el resultado coincide con el diseño que quiero.

Las cuatro fichas de libros indicadas anteriormente recibieron correcciones con Claude. Las demás fichas de `leer_cards_info/` se comprobaron después con las auditorías posteriores.

### Sesión 5: 20 de diciembre de 2026

**IA utilizada:** ChatGPT — GPT-6 y OpenCode — Big Pickle.
**Hora de finalización:** 02:30 (revisión con ChatGPT finalizada a la 01:30).

#### Trabajo realizado

- He revisado todos los HTML del proyecto.
- He revisado el apartado Explorar y las fichas individuales de lugares.
- He preparado la ficha HTML de Kyoto utilizando Bilbao como plantilla.
- En una revisión técnica posterior con OpenCode (Big Pickle), se comprobó el estado de Git, las rutas, los favicon, los `h1` y la coherencia del apartado Explorar.

#### Cambios realizados manualmente por mí

- He añadido manualmente JOMO y su subtítulo en las fichas de lugares, utilizando las clases comunes `ver-cards__contenido`, `ver-cards__titulo` y `ver-cards__subtitulo` para mantener el centrado.
- He añadido manualmente clases específicas a los elementos `<picture>` para facilitar la adaptación individual de las imágenes.
- He añadido manualmente el favicon en las páginas que he ido revisando.
- He eliminado `js/home.js` porque estaba vacío.

#### Problemas detectados por mí

- Detecté que había que revisar la coherencia de los HTML del apartado Explorar y de las fichas de lugares.
- Detecté que algunas páginas necesitaban ajustes manuales de encabezado, imagen y favicon durante la revisión.

#### Problemas detectados por la IA y revisados por mí

- En una revisión técnica posterior (OpenCode / Big Pickle, sin modificar archivos), se detectó que `series_card.html` mantiene el favicon antiguo (`media/favicon.png`) en vez de `media/favicon_jomo.svg`.
- Se detectó que `lugares/kyoto.html` no incluye la clase `ficha--viaje` en la sección principal (Bilbao y Oxford sí).
- Se detectó que `sobre.html` no tiene `h1` y su `<main>` está vacío.
- Se detectó que `peliculas_card.html` y `series_card.html` usan `footer__marca` como enlace en lugar de `<p>`.
- Se detectó que `skills/rutas-relativas.md` incluye un ejemplo de ruta que no coincide con la ubicación real de `lugares/bilbao.html`.
- Se detectó que `css/index.css` necesita una corrección para evitar que los estilos de ficha de viaje afecten a otras fichas y para revisar variables/duplicados (corrección propuesta en chat, no aplicada).

#### Estado al finalizar la sesión

El apartado Explorar tiene mapa general, mapas de país (España, Japón y Reino Unido) y fichas de Bilbao, Kyoto y Oxford preparadas. Queda revisar detalles de coherencia y hacer una revisión visual.

#### Pendiente registrado el 20 de diciembre, con estado actual

- [x] Añadir `ficha--viaje` en `lugares/kyoto.html`.
- [x] Corregir el favicon de `series_card.html` (`media/favicon_jomo.svg`).
- [x] Cambiar `footer__marca` a `<p>` en `peliculas_card.html` y `series_card.html`.
- [x] Sustituir `sobre.html` por `jomo.html` (contenido y `h1` incluidos).
- [x] Rellenar el `alt` de las imágenes de la home.
- [x] Un solo `h1` por página.
- [x] Animaciones, menú móvil y responsive revisados visualmente en móvil y escritorio.
- [x] Todos los HTML dados por terminados. Solo se tocan para correcciones.
- [x] Añadir las URL reales de Open Graph tras la publicación.
- [x] Corregir las 12 direcciones, los 5 títulos y las 2 imágenes señaladas en la revisión de Open Graph.
- [ ] Revisar la home contra el Figma (posición del texto del footer y tamaños).
- [x] Decidido conservar los bloques finales de `css/index.css` para el ejercicio; se anota la posibilidad de unificarlos en una revisión posterior.
- [ ] Incorporar manualmente la documentación propuesta el 21 de diciembre.
- [ ] Realizar la revisión manual final antes del commit.

### Sesión del 20 de diciembre de 2026: apartado JOMO y revisión responsive

**IA utilizada:** ChatGPT — GPT-6.

**Herramienta:** ChatGPT, mediante conversación.

#### Trabajo realizado

- Desarrollo del apartado JOMO en `jomo.html`, anteriormente llamado `sobre.html`.
- Preparación de la libreta interactiva con cuatro imágenes: cubierta, página A, página B y contraportada.
- Preparación de la interacción para pasar las páginas de la libreta.
- Desarrollo del formulario de contacto.
- Integración de la newsletter utilizando las clases y la estructura de la home.
- Ajuste del movimiento de la cubierta de la libreta: se desplaza ligeramente hacia la izquierda antes de mostrar la siguiente imagen. El resto de las páginas cambia mediante una transición de opacidad.
- Inicio de la revisión responsive de la página de inicio.
- Revisión del movimiento de las imágenes del manifiesto mediante el scroll.

#### Cambios realizados manualmente por mí

- Ajuste de la estructura del formulario de contacto.
- Agrupación del título y el texto del formulario en `.jomo__formulario--texto`.
- Ajustes visuales del tamaño de las páginas de la libreta.
- Revisión de las propuestas de código y detección de problemas visuales.

#### Revisión responsive de la home

Se ha comenzado a revisar la adaptación de `index.html` a dispositivos móviles.

El primer ajuste solicitado ha sido colocar los tres apartados de la home en una fila horizontal, en lugar de mostrarlos en columna:

- Películas y series.
- Leer.
- Explorar.

Se ha preparado una primera propuesta de CSS para mostrar los tres apartados en tres columnas y reducir el tamaño de sus imágenes.

#### Incidencias y tareas pendientes en ese momento

- Continuar la revisión responsive de la home, paso a paso.
- Comprobar el tamaño de las imágenes y los títulos de los apartados en pantallas pequeñas.
- Revisar el comportamiento de los elementos generados mediante JavaScript en `.apartado__destino`.
- Continuar ajustando el movimiento de las imágenes del manifiesto para retrasar su inicio y hacerlo más lento.
- Revisar el responsive del resto de páginas.
- Comprobar visualmente los cambios tanto en móvil como en escritorio.

#### Forma de trabajo

La IA entrega las propuestas y el código en el chat. La responsable del proyecto revisa, adapta y aplica manualmente los cambios.

No se modifican archivos directamente ni se realizan operaciones de Git. La responsable del proyecto mantiene el control de los cambios y decide qué incorporar.

### Revisión responsive de la home: 20 de diciembre de 2026

**IA utilizada:** ChatGPT — GPT-6.

**Archivos revisados:** `index.html`, `css/index.css` y `js/index.js`.

#### Trabajo realizado

- Inicio de la revisión responsive de la página de inicio.
- Revisión de la sección de apartados para mostrar las tres opciones en una fila horizontal en móvil: Películas y series, Leer y Explorar.
- Detección de que las imágenes del manifiesto solo aparecen una vez en el HTML y se desplazan mediante JavaScript hacia los apartados.
- Planteamiento de una segunda versión de los apartados para móvil, con destinos independientes para las imágenes (atributo `data-destino-movil`).
- Preparación de CSS para mostrar los apartados originales en escritorio y los nuevos en móvil.
- Preparación de una adaptación de JavaScript para crear copias de las imágenes del manifiesto en los destinos móviles.
- Comportamiento definido: en escritorio, las imágenes originales mantienen su movimiento; en móvil, permanecen en su sitio y las copias aparecen en los apartados inferiores.
- Ajustes adicionales: reducir la newsletter, ampliar el espacio de las carátulas de películas y series, eliminar el desplazamiento lateral de las carátulas seleccionadas en móvil y reducir el texto del footer en pantallas pequeñas.

#### Estado

La IA entregó las propuestas en el chat. Los cambios los revisé y apliqué yo manualmente. Comprobado visualmente en móvil y escritorio: por ahora se ve bien.

#### Forma de trabajo

La IA proporciona las propuestas de código en el chat. Yo reviso, adapto y aplico manualmente los cambios. No se modifican archivos directamente ni se realizan operaciones de Git.

### Auditoría y revisión de calidad: 20 de diciembre de 2026

**IA utilizadas:** Claude Sonnet 5.5 y OpenCode — Big Pickle.

#### Trabajo realizado

- Claude preparó los mensajes de auditoría por fases y revisó las respuestas de OpenCode (Big Pickle).
- OpenCode (Big Pickle) auditó el proyecto en modo solo lectura, sin modificar archivos ni hacer operaciones de Git:
  - Fase 1: HTML y navegación (42 páginas) y una re-revisión posterior.
  - Fase 2: CSS, JavaScript y responsive (revisión estática, sin navegador).
  - Fase 3: documentación (README, PLAN, AGENTS, skills y prompts).
  - Fase 4: Git y entrega. Cerrada con el informe final posterior.

#### Problemas detectados por la IA y corregidos por mí

- Las 19 fichas de `ver_cards_info/` tenían dos `h1`. Ahora tienen uno.
- El footer era distinto entre páginas. Ahora es el mismo.
- Cinco imágenes enlazadas como `.jpg` eran `.jpeg`. Corregidas.
- El `alt` de la imagen del hero era un texto provisional. Actualizado.
- El `aria-label` del menú no era igual en todas las páginas. Unificado.
- El favicon correcto es `media/favicon_jomo.svg`. El contexto inicial de la auditoría decía `.jpg` por error y por eso se había marcado como fallo.
- `.DS_Store` está incluido en `.gitignore`.

#### Detectado y estado actual

- El formulario de contacto de `jomo.html` no muestra una confirmación propia. **Decisión actual:** se mantiene como demostración; no es un error de entrega.
- `prefers-reduced-motion` no se respetaba en la biblioteca de Leer ni en la libreta de JOMO. **Corregido posteriormente.**
- Había 10 `console.log` de depuración en `js/peliculas_cards.js` y `js/series_cards.js`. **Eliminados posteriormente.**
- Había colores y medidas en `px` fuera de `:root` y de las media queries en `css/index.css`. **Corregidos; comprobado de nuevo el 21 de diciembre: 0 casos.**
- Las zonas táctiles de las chinchetas y de algunos campos de formulario se marcaron como pequeñas. **La responsable no ha reproducido el problema; se descartan.**
- Los JPG de Bilbao, Kyoto y Oxford se han optimizado en la entrega final: Bilbao pasa de 4,18 MB a 551 KB, Kyoto de 11,25 MB a 2,41 MB y Oxford de 11,03 MB a 2,30 MB.
- Open Graph y `https://jomo-zeta.vercel.app/`: **publicado y corregido.**

#### Estado

Todos los HTML están terminados. La documentación final se ha preparado el 21 de diciembre para su incorporación manual antes del commit.

#### Forma de trabajo

La IA audita y propone. Yo decido qué se corrige, aplico los cambios manualmente y hago los commits y los push.

### Sesión de trabajo y revisión: 20 de diciembre de 2026

#### Claude (Sonnet 5.5)

**Hora:** 19:30.

**Objetivo:** publicar la web, completar el Open Graph y cerrar los pendientes de código de la auditoría.

**Trabajo realizado con Claude**

- Guio la publicación de la web. Se utilizó Vercel en lugar de GitHub Pages. La web está publicada en https://jomo-zeta.vercel.app/ y conectada al repositorio de GitHub, por lo que cada `push` actualiza la publicación.
- Propuso el apartado «Web publicada» del README con la URL de Vercel.
- Proporcionó una plantilla de etiquetas Open Graph y Twitter para las 42 páginas HTML.
- Detectó que la home utilizaba la imagen de ejemplo de metatags.io.
- Redactó un mensaje para solicitar a OpenCode una revisión en solo lectura de Open Graph, rutas, `h1`, favicon, footer y mayúsculas.
- Comparó los informes de OpenCode y ChatGPT e identificó las diferencias entre ellos.
- Propuso los archivos completos `js/biblioteca.js` y `js/jomo.js`, incorporando el respeto a `prefers-reduced-motion`.
- Propuso los archivos completos `js/peliculas_cards.js` y `js/series_cards.js`, eliminando los 10 `console.log` y corrigiendo el comentario de duración a «1 segundo».
- Explicó conceptos como los breakpoints, los prompts antiguos y `prefers-reduced-motion`.
- Preparó un resumen para continuar la revisión con ChatGPT.

**Trabajo realizado por la responsable del proyecto**

- Publiqué la web en Vercel y la conecté al repositorio de GitHub.
- Añadí las etiquetas Open Graph y Twitter a los 42 archivos HTML.
- Copié manualmente en Visual Studio Code los cuatro archivos JavaScript propuestos por Claude.
- Comprobé mediante comandos que no quedaban colores sueltos ni valores `px` fuera de las media queries en `css/index.css`.
- Pasé el proyecto a ChatGPT para realizar una segunda revisión en solo lectura.
- Probé los cuatro archivos JavaScript en el navegador.
- La revisión de ChatGPT se realizó sobre el ZIP `jomo_web(1).zip`, compartido el 20 de diciembre de 2026.
- Revisé y eliminé las clases CSS sin uso detectadas durante la auditoría.

#### OpenCode (modelo Big Pickle)

**Rol:** auditor en solo lectura. No modificó archivos ni realizó commits ni `push`.

**Informe final de la Fase 5, anterior a la revisión de Open Graph**

OpenCode comprobó los siguientes aspectos:

- El repositorio estaba al día con `origin/main`: 26 commits y 310 archivos en Git.
- Los archivos `.gitignore` y `.gitattributes` eran correctos.
- El último commit real era `dc9ada9`, no `d455027`, como se había indicado anteriormente.
- El proyecto cumplía los mínimos de la PEC y no presentaba problemas que bloquearan la entrega.

**Estimación de la rúbrica: 14/15 puntos.**

| Apartado | Puntuación |
|---|---:|
| GIT | 5/5 |
| PLAN | 3,5/4 |
| AGENTS | 2,5/3 |
| SKILLS | 2/2 |
| README | 1/1 |

También detectó:

- `PLAN.md` (línea 407) y `AGENTS.md` (línea 398) indicaban que la Fase 4 estaba pendiente de resultado.
- Dos prompts conservaban nombres o referencias antiguas:
  - `prompts/prompt-home.md`: referencias a `sobre.html`, `peliculas.html` y «mapa interactivo».
  - `prompts/promt-jomo.md`: referencias a `media/sobre/` y `.sobre__formulario--texto`.
- 10 instrucciones `console.log`.
- 6 colores sueltos.
- 3 valores `px` fuera de las media queries.
- El formulario de contacto no tenía JavaScript.
- La implementación de `prefers-reduced-motion` estaba incompleta.

**Aspectos que OpenCode no pudo comprobar:** la vista real en navegador, las zonas táctiles, el contraste, la validación W3C y el estado de GitHub en vivo.

**Revisión de Open Graph en los 42 archivos HTML**

OpenCode comprobó:

- Los cinco metadatos `og:*` y los cinco `twitter:*` estaban presentes en las 42 páginas.
- Había un solo `title` y una sola `description` por página.
- Las 42 páginas tenían un `h1`, un favicon y un footer común.
- Se detectaron 648 rutas locales sin errores.
- No se encontraron riesgos relacionados con nombres en mayúsculas.

También señaló los siguientes problemas:

- 12 páginas tenían valores de `og:url` que apuntaban a nombres de archivo que no existían.
- 5 valores de `og:title` eran distintos del `title`: `libros`, `lugares`, `peliculas_card`, `series_card` y `oni`.
- Dos imágenes no existían: `media/og-jomo.jpg` en `index.html` y `media/NOMBRE-IMAGEN` en `ver.html`.
- Seguían apareciendo los marcadores `[URL-DE-TU-WEB]` en `PLAN.md` (línea 427) y `skills/seo-og.md`.
- 6 imágenes utilizadas en `og:image` superaban 1 MB.
- Había cambios sin commit en 42 archivos HTML, `README.md` y `media/jomo_op.jpg`.

OpenCode tampoco pudo comprobar cómo se muestran las tarjetas al compartir los enlaces en redes sociales.

**Trabajo realizado por la responsable del proyecto a partir de los informes**

- Lancé la Fase 5 y la revisión de Open Graph con OpenCode.
- Compartí sus resultados con Claude para comparar los informes y preparar las correcciones.
- Apliqué manualmente en Visual Studio Code las propuestas de código de Claude a partir de los hallazgos de OpenCode.
- Corregí manualmente las 12 direcciones, los 5 títulos y las dos imágenes señaladas en la revisión de Open Graph.

#### Segunda revisión con ChatGPT

- ChatGPT realizó una revisión estática del proyecto a partir del ZIP compartido, sin modificar archivos ni realizar operaciones de Git.
- La revisión posterior confirmó que en la versión examinada no quedaban colores sueltos ni valores `px` fuera de las media queries.
- También se revisaron los archivos de documentación, las reglas del proyecto, los metadatos y los aspectos responsive.
- Los informes de OpenCode correspondían a una versión anterior del proyecto. Por tanto, sus hallazgos deben interpretarse teniendo en cuenta las correcciones realizadas posteriormente.

#### Estado al terminar la sesión

**Completado:**

- Publicación de la web en Vercel y conexión con GitHub.
- Incorporación de etiquetas Open Graph y Twitter en los 42 archivos HTML.
- Copia manual de los cuatro archivos JavaScript propuestos por Claude.
- Revisión de `prefers-reduced-motion` en biblioteca y libreta.
- Comprobación de que no quedaban colores sueltos ni valores `px` fuera de las media queries en `css/index.css`.
- Corrección de las 12 direcciones `og:url`/`twitter:url`, los 5 títulos y las dos imágenes señaladas.
- Eliminación de clases CSS sin uso.

**Pendiente de confirmar o completar:**

- Comparación visual final con Figma.
- Confirmación de las pruebas visuales específicas de las propuestas de Claude del 21 de diciembre.
- Decisión sobre unificar o conservar los bloques finales de CSS.
- Incorporación manual de la documentación propuesta el 21 de diciembre.
- Commit y `push` finales.
- Auditoría global final de la PEC 06.

**NO COMPROBADO:**

- La apariencia de las tarjetas al compartir los enlaces en redes sociales.
- El resultado visual final de la comparación con Figma.
- Las pruebas específicas de cada una de las propuestas de Claude del 21 de diciembre.

### Sesión del 21 de diciembre de 2026: auditoría de JavaScript y recursos (OpenCode)

**IA utilizada:** OpenCode — Big Pickle.  
**Forma de trabajo:** solo lectura. No se modificaron archivos ni se ejecutaron operaciones de Git.

#### Trabajo realizado

- Auditoría de los 5 archivos JavaScript y los 42 archivos HTML.
- Comprobación de rutas de scripts, errores de sintaxis y errores en consola al cargar las páginas.
- Revisión de interacciones: menú móvil, footer, manifiesto, newsletter, tarjetas, navegación a fichas, biblioteca y libreta.
- Revisión de 439 enlaces locales: 0 rotos.
- Auditoría de recursos: 553 referencias locales, 0 rotas; 141 `<picture>` con orden AVIF → WebP → PNG/JPG; 42 favicons correctos; 42 imágenes OG/Twitter con HTTP 200; fuentes externas con HTTP 200.
- Comprobación de extensiones reales de imagen y ausencia de colisiones por mayúsculas/minúsculas.
- Comprobación de `loading="lazy"`: las imágenes cargan al entrar en pantalla.
- Revisión de la documentación para preparar la entrega de la PEC 06.

#### Problemas reales detectados

- Ninguno en JavaScript ni en recursos.
- En documentación: listados pendientes desactualizados y contradicción entre «Fase 4 pendiente» y el informe final posterior.

#### Observaciones no bloqueantes

- 11 archivos `.DS_Store` locales, no versionados.
- Duplicados `film_home.*` y `media/ver/film_ver.*`, conservados por decisión previa.
- JPG grandes de la libreta de JOMO, con alternativas AVIF/WebP disponibles.
- Dependencias externas de Google Fonts y Remixicon, que funcionan correctamente.

### Sesión de Claude Sonnet 5.5 del 21 de diciembre de 2026 (traspaso)

**IA:** Claude Sonnet 5.5, mediante conversación.  
**Entrega prevista:** 22 de diciembre de 2026.  
**Forma de trabajo:** la IA propuso código en el chat, sin tocar archivos ni hacer Git. La responsable copia, revisa y decide.

| # | Petición | Archivo | Estado real comprobado el 21 de diciembre |
|---|---|---|---|
| 1 | Las imágenes de la home se quedaban a medio recorrido | `js/index.js` | Presente en el código. Prueba específica no confirmada en esta sesión |
| 2 | Título y frase del hero con el estilo de `.ver-cards` | `css/index.css` | Presente. Prueba específica no confirmada |
| 3 | Arrastrar la biblioteca con el ratón, además del movimiento automático | `js/biblioteca.js` | Presente. Prueba específica no confirmada |
| 4 | Fondo blanco en la presentación de JOMO | `jomo.html`, `css/index.css` | Presente `.jomo__presentacion`. Prueba específica no confirmada |
| 5 | Título y subtítulo en distinta posición según la página | `css/index.css` | Presente `--arriba-titulo` y `--tamano-titulo`. Se solapa con los bloques 7 y 8 |
| 6 | Código más limpio | `css/index.css` | No documentado como cambio aplicado. Persisten reglas repetidas y el comentario `Borde temporal...`. Sí se comprueba: 0 `!important`, 0 `px` fuera de media queries y 0 hex fuera de `:root`/media queries |
| 7 | Mapas de Explorar que no se ajustaban | `lugares/japon.html`, `lugares/reino_unido.html`, `css/index.css` | No aplicado tal cual: siguen los contenedores anidados. Hay reglas de tamaño y posición, sin prueba visual documentada |
| 8 | Ajustar a mano el bloque de título | `css/index.css` | Presente. Se solapa con el bloque 5 |

#### Incidencias de la sesión de Claude

- El primer ajuste de posición (propuesta 5) no bastó para lo que se pedía y se añadieron los bloques 7 y 8.
- Los bloques 5, 7 y 8 se solapan al final de `css/index.css`. Conviene decidir si se unifican o se conservan para el ejercicio.
- Las posiciones nuevas de las chinchetas de Kyoto y Oxford son estimadas y no tienen una comprobación visual documentada en esta sesión.

## Estado final de la PEC 06 — 21 de diciembre de 2026

**Completado**

- Proyecto desarrollado y publicado.
- Auditorías de HTML, CSS, JavaScript, responsive, documentación, Git, Open Graph y recursos realizadas.
- Correcciones reales aplicadas por la responsable.
- Documentación final propuesta por las herramientas de IA e incorporada manualmente por la responsable.
- Revisión visual final y comparación con Figma realizadas.
- Comprobaciones visuales y funcionales de los ajustes finales completadas.
- Navegación y responsive comprobados en móvil y escritorio.
- Comparación con el proyecto manual documentada.
- Auditoría global final de la PEC 06 realizada.
- Documentación preparada para el cierre y la entrega.

**Cierre de la sesión**

La sesión de desarrollo y auditoría se da por finalizada. Solo queda realizar la última actualización documental, revisar los cambios, ejecutar el commit y push final y entregar el proyecto en Google Classroom.

No quedan tareas de desarrollo pendientes para cumplir los requisitos de la PEC 06.

#### Cierre final del 21 de diciembre de 2026

La responsable ha completado las comprobaciones visuales y funcionales que figuraban como NO COMPROBADAS en las auditorías anteriores. Se ha realizado la comparación visual final con Figma y se han revisado la navegación, el responsive en móvil y escritorio, las tarjetas al compartir, las posiciones de las chinchetas de Kyoto y Oxford y los ajustes propuestos por Claude.

Las incidencias documentales señaladas en la auditoría global se resolverán en esta actualización final de los archivos Markdown. La auditoría global de la PEC 06 queda completada.

La lista de pendientes anterior se conserva como registro del estado en el momento de aquella revisión, no como lista de tareas pendientes de entrega. No quedan pendientes. 