# PLAN.md: historial del proyecto

Registro de todo lo que se ha hecho, en orden. Se actualiza al final de cada sesión.

## Datos del proyecto

- **Proyecto:** jomo_web, blog personal minimalista de recomendaciones
- **Asignatura:** Diseño web, PEC 06 (proyecto con IA)
- **Entrega:** 22 de diciembre de 2026
- **Diseño en Figma:** [https://www.figma.com/design/4GqdOYLePmRHZNHoZLq8Mb/Blog_dise%C3%B1o?node-id=0-1&t=fAv18TbPaaaVSN5n-1](https://www.figma.com/design/4GqdOYLePmRHZNHoZLq8Mb/Blog_dise%C3%B1o?node-id=0-1\&t=fAv18TbPaaaVSN5n-1)
- **Repositorio:** [https://github.com/aangelating/jomo_web](https://github.com/aangelating/jomo_web)

## Decisiones tomadas

| Decisión | Motivo |
| ---------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| CSS plano con custom properties (sin Sass) | Más fácil de entender y revisar sin experiencia previa |
| Metodología BEM | Requisito del proyecto, clases predecibles |
| Paleta azul/marfil (#4A88C4, #70B8FC, #FBF7EF, #FFFFFF, #244F78) | Es la del Figma real. La paleta cálida inicial era un error del contexto |
| Fuentes Instrument Serif, Instrument Sans e Inter (Google Fonts) | Son las del Figma. Timeless Serif descartada |
| Un CSS y un JS compartidos para todo el proyecto (`css/index.css` y `js/index.js`) | Facilita el mantenimiento y evita duplicar estilos y comportamientos |
| Imágenes en `media/` dentro de elementos `<picture>` | Requisito mío; permite utilizar distintos formatos de imagen |
| Leaflet + OpenStreetMap para el mapa | No necesita clave de API |
| Mantener el mismo header y footer en todas las páginas | Para conservar una estructura visual común y evitar diferencias entre archivos HTML |
| Gestión manual de documentación y Git | Yo creo y modifico los archivos `.md` y realizo manualmente los commits y los envíos al repositorio |
| Fichas de lugares en Explorar | Las fichas de Bilbao, Kyoto y Oxford mantienen encabezado JOMO centrado, `section.ficha.ficha--viaje` y estilos específicos limitados para no afectar a otras fichas |

## Plan por sesiones

- [x] Sesión 1: base del repositorio (Git, documentación)
- [x] Sesión 2: sistema de diseño (variables, base, header y footer)
- [x] Sesión 3: Inicio y componente tarjeta
- [x] Sesión 4: Películas y series, Libros y fichas
- [x] Sesión 5: Lugares con mapa interactivo
- [ ] Sesión 6: Sobre el blog, animaciones, menú móvil, Open Graph, responsive
- [ ] Sesión 7: revisión manual y README final

## Historial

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
  - Detecté y corregí nombres mal escritos (`promts`, `libos.html`).
  - Renombré `skill` a `skills`.
  - Eliminé el `home.js` antiguo.
  - Asigné `home_first.png` y `home_second.png` a las dos fotos del hero.

### Sesión 2: 19 de diciembre de 2026

**IA utilizada:** ChatGPT — GPT-6.  
**Hora de finalización:** 14:00.

- **Qué se hizo:**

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

- **Revisado y cambiado por mí:**
  - La estructura inicial de navegación no reproducía completamente el diseño de Figma.
  - Faltaba el título JOMO en el centro de la navegación entre películas y series.
  - No quería un enlace de vuelta adicional. Quería conservar los botones visuales de películas y series de la página anterior.
  - El tamaño inicial del título de la ficha era demasiado grande.
- **Ajustes incorporados a mi versión:**
  - He mantenido la navegación de películas y series dentro de las fichas.
  - He incorporado JOMO en el centro de esa navegación.
  - He conservado el header y el footer del resto del proyecto.
  - He organizado las imágenes de las fichas en sus carpetas correspondientes.
  - He mantenido la estructura HTML común para las fichas de películas y series.
- **Pendiente al finalizar esa sesión:**

  En ese momento quedaban por revisar las rutas relativas, las proporciones visuales, las opiniones personales y algunos ajustes de la home, además de crear las páginas que faltaban. Estas tareas se fueron revisando durante el desarrollo posterior.

### Sesión 3: 19 de diciembre de 2026

**IA utilizada:** ChatGPT — GPT-6.  
**Hora de finalización:** 17:00.

### Trabajo realizado

He terminado el apartado Leer, que incluye:

- La biblioteca de libros.
- Las tarjetas de información de los libros.
- Las fichas individuales de cada libro.

El apartado Leer queda terminado.

También se ha realizado una revisión de los archivos HTML de las fichas individuales para corregir las rutas relativas de los recursos.

### Errores detectados por mí

- La IA supuso que la tipografía utilizada en el diseño era Timeless Serif. Sin embargo, mi diseño de Figma utiliza Instrument Serif, Instrument Sans e Inter.
- Detecté que la IA cambiaba en distintas ocasiones el formato del header y del footer entre diferentes archivos HTML. Tuve que señalar que ambos debían mantener la misma estructura y diseño común en todas las páginas.

### Errores detectados por la IA y revisados por mí

Al revisar el diseño real de Figma se detectaron varias diferencias respecto al contexto inicial:

- La paleta real utiliza azul y marfil, no los tonos cálidos que se habían supuesto inicialmente.
- En mi HTML faltaban los scripts y las fuentes.
- La imagen del libro tenía el atributo `src` vacío.

### Cambios realizados manualmente por mí

- He preparado las imágenes de las portadas de los libros para utilizarlas en el apartado Leer.
- He añadido las direcciones y rutas de los archivos HTML que he creado para las fichas individuales de los libros.

### Cambios de diseño que solicité

- Sustituir los puntos del efecto hover por una mancha difuminada.
- Mantener un único archivo CSS y un único archivo JS compartidos para todo el proyecto.
- Recibir los archivos completos para poder copiarlos, revisarlos y adaptarlos.
- Mantener el mismo formato de header y footer en todos los archivos HTML, sin introducir cambios de estructura o diseño entre páginas.

### Correcciones realizadas con IA

- He utilizado ChatGPT para revisar las rutas relativas de los HTML de las fichas individuales de los libros.
- Se han corregido las rutas que apuntaban a una ubicación incorrecta de los recursos.
- Se han adaptado las rutas del CSS, JavaScript, imágenes y enlaces a otras páginas para que funcionen desde la carpeta `leer_cards_info/`.
- Se ha mantenido la estructura de las fichas, sin modificar su diseño ni el contenido de los libros.

### Correcciones realizadas manualmente en el repositorio

He corregido los siguientes nombres:

- `promts` → `prompts`
- `libos.html` → `libros.html`
- `skill` → `skills`
- `nombre_archivos.md` → `nombres-archivos.md`
- `animaciones_scroll.md` → `animacion-scroll.md`
- `agents.md` → `AGENTS.md`
- `plan.md` → `PLAN.md`

También he eliminado el archivo antiguo `js/home.js` y he asignado `home_first.png` y `home_second.png` a las dos fotografías del hero.

### Gestión manual de documentación y control de versiones

La documentación Markdown (`.md`) es responsabilidad mía. Creo, modifico y actualizo manualmente archivos como `README.md`, `PLAN.md` y `AGENTS.md`. Las IA pueden proponer textos y contenidos, pero yo decido qué incorporar.

También realizo manualmente las operaciones de Git, incluidos los commits y los envíos (`push`) al repositorio de GitHub. Las IA pueden proporcionarme los comandos y explicarme cómo utilizarlos, pero no realizan estas operaciones.

### Estado al finalizar la sesión

El apartado Leer está terminado. La biblioteca y las fichas individuales de información de los libros están completadas. También se han corregido las rutas relativas de los HTML de las fichas.

No quedan tareas pendientes en este apartado.

### Sesión 4: 19 de diciembre de 2026

**IA utilizadas:** ChatGPT — GPT-6 y Claude Sonet 5.5.  
**Hora de finalización:** 22:00.

### Trabajo realizado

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

Queda pendiente revisar las demás fichas de libros.

### Errores detectados por mí

- Detecté que la primera propuesta de la imagen de navegación no respetaba el sistema de imágenes del proyecto.
- Señalé que todas las imágenes debían mantener el elemento `<picture>` con sus tres formatos: AVIF, WebP y PNG.
- Corregí la ubicación de la imagen de navegación para que utilizara la carpeta `media/explorar/`.

### Cambios realizados manualmente por mí

- He actualizado la ruta de la imagen de navegación a `media/explorar/`.
- He incorporado los formatos AVIF, WebP y PNG para la imagen de navegación.
- He revisado el HTML de Bilbao y he proporcionado la versión actualizada sobre la que continuar trabajando.
- He mantenido las rutas de las imágenes de Bilbao dentro de `media/explorar/españa/`.

### Cambios de diseño que solicité

- Mantener el header y el footer iguales a los del resto de páginas.
- Mantener JOMO y su subtítulo central.
- Separar visualmente «Bilbao» y «País Vasco».
- Mostrar «País Vasco» más pequeño y en azul.
- Justificar los textos normalmente.
- Colocar «Sitios que visitar» y «Sitios donde comer» en dos columnas.
- Separar los apartados mediante una línea fina del azul del proyecto.
- Hacer más grande la imagen lateral.
- Ampliar únicamente los contenedores de los lugares, sin agrandar el resto de la información.

### Correcciones y propuestas realizadas con ChatGPT

- Se ha preparado el HTML de la ficha de Bilbao.
- Se han adaptado las rutas relativas al archivo `lugares/españa/bilbao.html`.
- Se han propuesto estilos CSS específicos para la ficha de lugares.
- Se ha propuesto una distribución en dos columnas para los apartados de lugares.
- Se ha propuesto una adaptación responsive para pantallas pequeñas.
- Se ha propuesto ampliar la anchura de los contenedores de los lugares sin modificar el tamaño de la imagen ni de la introducción.

### Correcciones realizadas con Claude

- Se han revisado y corregido algunos detalles de las fichas individuales de libros de `leer_cards_info/`.
- Las fichas corregidas hasta ahora son `alquimista`, `archivos_disney`, `biblioteca_medianoche` y `canciones_paula`.
- Queda pendiente revisar el resto de las fichas.

### Estado al finalizar la sesión

He terminado el apartado Explorar y la preparación de las imágenes de `media/` para las tarjetas de información.

La ficha de Bilbao tiene preparada su estructura HTML y una primera propuesta de estilos CSS. Queda revisar visualmente los tamaños y la distribución de los contenedores para confirmar que el resultado coincide con el diseño que quiero.

Las cuatro fichas de libros indicadas anteriormente han recibido correcciones con Claude. La revisión de las demás fichas de `leer_cards_info/` sigue pendiente.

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

### Pendiente

- Aplicar manualmente la corrección de `css/index.css` propuesta en chat y revisar visualmente que no cambie el diseño.
- Añadir `ficha--viaje` en `lugares/kyoto.html`.
- Corregir el favicon de `series_card.html` (`media/favicon_jomo.svg`).
- Cambiar `footer__marca` a `<p>` en `peliculas_card.html` y `series_card.html`.
- Completar `sobre.html` (contenido y `h1`).
- Revisar la home contra el Figma (posición del texto del footer y tamaños).
- Rellenar el `alt` de la primera foto del hero en `index.html`.
- Añadir las URL de Open Graph cuando la web esté publicada.
- Hacer revisión visual pendiente (móvil y escritorio) en una ficha de libro/película y en Bilbao/Oxford/Kyoto.
- Revisar las fichas restantes de `leer_cards_info/`.
- Decidir en la próxima sesión si la estructura de encabezado (`h1` JOMO + subtítulo) se aplica también a fichas de libros/películas/series o solo a Explorar.
- Comprobar las animaciones, el menú móvil y el diseño responsive.
- Realizar la revisión manual final del proyecto y actualizar el README.

### Sesión del 20 de diciembre de 2026 — Apartado JOMO y revisión responsive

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
- Agrupación del título y el texto del formulario en `.sobre__formulario--texto`.
- Ajustes visuales del tamaño de las páginas de la libreta.
- Revisión de las propuestas de código y detección de problemas visuales.

#### Revisión responsive de la home

Se ha comenzado a revisar la adaptación de `index.html` a dispositivos móviles.

El primer ajuste solicitado ha sido colocar los tres apartados de la home en una fila horizontal, en lugar de mostrarlos en columna:

- Películas y series.
- Leer.
- Explorar.

Se ha preparado una primera propuesta de CSS para mostrar los tres apartados en tres columnas y reducir el tamaño de sus imágenes.

**Estado:** pendiente de comprobar y ajustar visualmente. No se considera resuelto hasta confirmar que funciona correctamente.

#### Incidencias y tareas pendientes

- Continuar la revisión responsive de la home, paso a paso.
- Conseguir que los tres apartados se muestren en una fila horizontal en móvil.
- Comprobar el tamaño de las imágenes y los títulos de los apartados en pantallas pequeñas.
- Revisar el comportamiento de los elementos generados mediante JavaScript en `.apartado__destino`.
- Continuar ajustando el movimiento de las imágenes del manifiesto para retrasar su inicio y hacerlo más lento.
- Revisar el responsive del resto de páginas.
- Comprobar visualmente los cambios tanto en móvil como en escritorio.

#### Forma de trabajo

La IA entrega las propuestas y el código en el chat. La responsable del proyecto revisa, adapta y aplica manualmente los cambios.

No se modifican archivos directamente ni se realizan operaciones de Git. La responsable del proyecto mantiene el control de los cambios y decide qué incorporar.