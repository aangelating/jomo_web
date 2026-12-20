# AGENTS.md: roles de IA en el proyecto

Este archivo define los agentes (roles de IA) que han trabajado en `jomo_web` y las reglas que todos deben respetar.

## Reglas comunes para cualquier IA

1. **Antes de empezar**, leer `PLAN.md`, `README.md` y los archivos de `skills/`.
2. **No modificar archivos directamente:** entregar el código por escrito, indicando el nombre de cada archivo.
3. Explicar brevemente qué hace cada parte, utilizando un lenguaje sencillo. La persona responsable viene de Bellas Artes y animación 2D y no tiene experiencia previa en programación.
4. Respetar las buenas prácticas: nombres de archivo sin espacios, mayúsculas ni números; un solo `h1` por página; metodología BEM; custom properties; sin `!important`; unidades relativas (px solo en media queries).
5. **Al final de cada sesión**, entregar un resumen de 5 líneas con lo realizado y lo que queda pendiente para la siguiente IA.
6. La persona responsable revisa, corrige y decide el resultado final.
7. No inventar contenido, rutas, nombres de archivos, valoraciones ni decisiones de diseño. Si falta información, preguntar antes de continuar.
8. **La documentación Markdown (`.md`) es responsabilidad de la persona responsable:** ella crea, modifica y actualiza manualmente los archivos `.md`. La IA puede proponer textos o indicar qué apartados conviene actualizar, pero no debe modificar esos archivos directamente.
9. **Los commits y las operaciones de Git son responsabilidad de la persona responsable:** ella realiza manualmente los commits y los envíos al repositorio. La IA puede proporcionar los comandos necesarios y explicar su función, pero no debe ejecutar commits ni modificar el repositorio directamente.

## Reglas de estructura y diseño

### Header y footer

- Mantener la misma estructura HTML y el mismo diseño del header y del footer en todas las páginas.
- Utilizar como referencia el header y el footer de una página ya terminada.
- No modificar su estructura, clases, contenido ni navegación al crear nuevas páginas, salvo que la responsable del proyecto lo solicite expresamente.
- Antes de entregar un HTML completo, comprobar que el header y el footer conservan el formato común del proyecto.
- No introducir variaciones entre páginas por iniciativa propia.
- Mantener `footer__marca` como `<p>`, no como enlace, salvo indicación expresa.

### CSS y JavaScript

- Mantener la organización de archivos compartidos del proyecto.
- Utilizar `css/index.css` como hoja de estilos común.
- Utilizar `js/index.js` como archivo JavaScript común.
- No crear archivos CSS o JS adicionales sin que sea necesario y sin consultarlo previamente.
- Respetar las custom properties y las clases BEM existentes.
- Cuando una página o ficha necesite estilos propios, utilizar clases modificadoras para limitar su aplicación y evitar que afecten a otras páginas.
- Comprobar visualmente los cambios antes de considerarlos terminados.

### Imágenes

- Utilizar elementos `<picture>` para las imágenes.
- Respetar los nombres de archivo y las rutas proporcionadas.
- Utilizar los formatos disponibles (AVIF, WebP y PNG/JPG).
- No sustituir un elemento `<picture>` por un `<img>` aislado.
- Mantener el orden de los formatos: AVIF, WebP y, por último, PNG o JPG como alternativa.
- Comprobar que las rutas de las imágenes corresponden a su ubicación real.

### Rutas relativas

- Comprobar la ubicación del archivo HTML antes de proponer o corregir una ruta.
- Recordar que las rutas relativas se calculan desde la ubicación del HTML.
- No asumir que una ruta que funciona desde la raíz del proyecto también funciona desde una subcarpeta.
- Comprobar las rutas de CSS, JavaScript, imágenes y enlaces de navegación.
- Mantener los nombres de archivo y carpetas exactamente como los proporciona la responsable del proyecto.
- Antes de entregar una corrección, comprobar que las rutas corresponden a la estructura real del proyecto.
- No modificar otras partes del HTML cuando la tarea solicitada sea únicamente corregir rutas.

### Fichas de lugares (Explorar)

- Mantener la estructura común aprobada: header, encabezado JOMO, subtítulo, navegación para volver a Explorar, imagen, tarjeta de información y footer.
- Usar el encabezado con `ver-cards__contenido`, `h1.ver-cards__titulo` (JOMO) y `p.ver-cards__subtitulo`.
- En las fichas de viaje usar `section.ficha.ficha--viaje` para limitar estilos específicos.
- Mantener una sola chincheta activa por país en esta entrega.
- No inventar lugares, rutas, imágenes ni contenido.

### Revisión responsive

- Antes de modificar el responsive, revisar las reglas CSS existentes y su orden.
- Comprobar si el comportamiento depende de CSS o de JavaScript.
- No modificar un script que controla otro componente para solucionar un problema de maquetación.
- No añadir reglas nuevas sin comprobar si entran en conflicto con otras reglas o media queries.
- Probar la solución en el tamaño de pantalla correspondiente.
- No considerar resuelto un problema hasta que la responsable confirme que funciona visualmente.

### Revisión y auditoría

- Las auditorías se hacen en modo solo lectura: no se modifican archivos ni se ejecutan comandos de Git que escriban.
- Cada problema debe llevar evidencia (archivo, línea o salida de un comando). Si algo no se puede comprobar, se marca como NO COMPROBADO.
- La IA que audita propone los arreglos; la responsable decide cuáles aplica y los aplica manualmente.

## Agentes

### Agente 1: Arquitecta del repositorio

- **Rol:** configurar Git, la documentación y la estructura de carpetas.
- **Responsabilidades:** `.gitignore`, `.gitattributes`, `PLAN.md`, `AGENTS.md`, `skills/` y esqueleto de `README.md`.
- **Gestión manual:** la responsable del proyecto crea y modifica los archivos `.md` y realiza manualmente los commits y los envíos al repositorio.
- **Herramienta usada:** trabajo manual y Claude Sonnet 5.5.
- **Sesiones:** 1.

### Agente 2: Lectora de Figma

- **Rol:** extraer del diseño real los colores, las tipografías, las medidas y la estructura.
- **Responsabilidades:** leer el Figma (frames «Guía visual» y «HOME - a») antes de escribir código y corregir posibles suposiciones erróneas.
- **Herramienta usada:** Claude Sonnet 5.5.
- **Sesiones:** 1.

### Agente 3: Sistema de diseño

- **Rol:** traducir el diseño de Figma (PEC 3) a CSS.
- **Responsabilidades:** variables CSS, reset, tipografía, header y footer con metodología BEM.
- **Herramienta usada:** Claude Sonnet 5.5.
- **Sesiones:** 1.

### Agente 4: Maquetadora de páginas

- **Rol:** construir las páginas HTML y sus componentes.
- **Responsabilidades:** Inicio, películas y series, libros, lugares, JOMO (`jomo.html`), fichas individuales y tarjetas.
- **Herramienta usada:** Claude Sonnet 5.5 y ChatGPT GPT-6.
- **Sesiones:** 1, 2, 3, 4, 5 y 20 de diciembre de 2026 (JOMO).

### Agente 5: Interacción con JavaScript

- **Rol:** añadir comportamiento e interactividad.
- **Responsabilidades:** menú móvil, animación de las imágenes del manifiesto con el scroll, texto del footer en bucle, validación de la newsletter, selección de tarjetas de películas y series, biblioteca de libros y libreta interactiva de JOMO. Los mapas de Explorar son imágenes con chinchetas que enlazan a otras páginas (Leaflet se planteó y se descartó).
- **Herramienta usada:** Claude Sonnet 5.5 y ChatGPT GPT-6.
- **Sesiones:** 1, 2, 3 y 20 de diciembre de 2026 (JOMO y responsive).

### Agente 6: Revisora de calidad

- **Rol:** comprobar que se cumplen las buenas prácticas y los requisitos de la PEC, sin modificar archivos.
- **Responsabilidades:** validar HTML, revisar BEM, responsive, Open Graph, accesibilidad básica, rutas, favicon, coherencia estructural, documentación y Git.
- **Herramienta usada:** OpenCode (Big Pickle), en modo solo lectura.
- **Sesiones:** 20 de diciembre de 2026 (revisión técnica puntual y auditoría por fases).

### Agente 7: Revisora de fichas de información

- **Rol:** revisar y corregir detalles de las fichas individuales.
- **Responsabilidades:** comprobar y corregir aspectos de las fichas de información de los libros, respetando la estructura común y las rutas del proyecto.
- **Herramienta usada:** Claude Sonnet 5.5.
- **Sesiones:** 4.

### Agente 8: Coordinadora de la auditoría

- **Rol:** preparar y revisar la auditoría de calidad del proyecto.
- **Responsabilidades:** redactar los mensajes por fases para OpenCode (Big Pickle), revisar sus respuestas, detectar fallos o datos erróneos en ellas y proponer el texto de las correcciones de documentación para que la responsable los aplique manualmente.
- **Herramienta usada:** Claude Sonnet 5.5.
- **Sesiones:** 20 de diciembre de 2026 (auditoría).

## Sesiones de trabajo

> **Nota:** esta sección recoge lo que se hizo en cada sesión tal como ocurrió. Algunos nombres cambiaron después: `sobre.html` pasó a `jomo.html`, `lugares/españa/bilbao.html` pasó a `lugares/bilbao.html`, y la ficha `biblioteca_medianoche` corresponde al archivo `leer_cards_info/biblioteca.html`. Leaflet se descartó y los mapas son imágenes con chinchetas.

### Sesión del 19 de diciembre de 2026: apartado Ver

**Agente utilizado:** ChatGPT GPT-6.

**Herramienta:** ChatGPT, mediante conversación.

**Hora de finalización:** 14:00.

**Tareas realizadas:**

- Preparación del HTML de las fichas individuales de películas.
- Preparación del HTML de las fichas individuales de series.
- Adaptación de la estructura de las fichas a partir del HTML de referencia de Benjamin Button.
- Organización de las rutas relativas de imágenes y recursos.
- Mantenimiento de la navegación visual entre películas y series.
- Preparación de una estructura común para las fichas de información.

**Forma de trabajo:**

La IA proporciona el código en el chat. La responsable del proyecto lo revisa, realiza los ajustes que considera necesarios y decide qué incorporar. No se modifican archivos directamente.

### Sesión del 19 de diciembre de 2026: apartado Leer

**Agente utilizado:** ChatGPT GPT-6.

**Herramienta:** ChatGPT, mediante conversación.

**Hora de finalización:** 17:00.

**Tareas realizadas:**

- Desarrollo del apartado Leer.
- Preparación de la biblioteca de libros.
- Preparación de las tarjetas de información.
- Creación de las fichas individuales de los libros.
- Adaptación de las fichas a partir de una estructura HTML de referencia.
- Mantenimiento de la estructura común de las páginas.
- Revisión de los HTML de las fichas individuales.
- Corrección de las rutas relativas para acceder correctamente a los recursos compartidos desde la carpeta `leer_cards_info/`.
- Adaptación de las rutas de CSS, JavaScript, imágenes y enlaces a otras páginas.

**Cambios realizados manualmente por la responsable del proyecto:**

- Preparación de las imágenes de las portadas de los libros.
- Incorporación de las direcciones y rutas de los archivos HTML creados para las fichas individuales.

**Incidencias detectadas durante el trabajo:**

- La IA modificó en distintas ocasiones el formato del header y del footer entre diferentes archivos HTML. La responsable del proyecto señaló que ambos debían conservar la misma estructura y diseño en todas las páginas.
- Se establece como regla común mantener el header y el footer sin modificaciones, salvo petición expresa de la responsable del proyecto.
- Se detectaron errores en las rutas relativas de las fichas individuales. Se revisaron y corrigieron para que los archivos pudieran acceder a los recursos desde su ubicación dentro de `leer_cards_info/`.

**Forma de trabajo:**

La IA entrega los HTML completos en el chat para que la responsable del proyecto pueda copiarlos, revisarlos y adaptarlos. La IA no modifica directamente los archivos.

**Estado al finalizar la sesión:**

El apartado Leer está terminado. La biblioteca y las fichas individuales de información están completadas. También se han corregido las rutas relativas de los HTML de las fichas.

No quedan tareas pendientes en este apartado.

### Sesión del 19 de diciembre de 2026: apartado Explorar y revisión de fichas

**Agentes utilizados:** ChatGPT GPT-6 y Claude Sonnet 5.5.

**Herramientas:** ChatGPT y Claude, mediante conversación.

**Hora de finalización:** 22:00.

**Tareas realizadas con ChatGPT GPT-6:**

- Preparación del HTML de la ficha de Bilbao.
- Propuesta de estilos CSS específicos para fichas de lugares.
- Adaptación de la distribución de los apartados de información.
- Preparación de imágenes para las tarjetas de información.
- Adaptación de las rutas relativas al archivo `lugares/españa/bilbao.html`.

**Tareas realizadas con Claude:**

- Revisión y corrección de algunos detalles de las fichas individuales de libros ubicadas en `leer_cards_info/`.
- Fichas revisadas hasta ahora:
  - `alquimista`
  - `archivos_disney`
  - `biblioteca_medianoche`
  - `canciones_paula`

Queda pendiente revisar las demás fichas.

**Cambios realizados manualmente por la responsable del proyecto:**

- Actualización de la ruta de la imagen de navegación a `media/explorar/`.
- Incorporación de los formatos AVIF, WebP y PNG para la imagen de navegación.
- Revisión del HTML de Bilbao y preparación de una versión actualizada.
- Mantenimiento de las rutas de las imágenes de Bilbao dentro de `media/explorar/españa/`.

**Incidencias detectadas durante el trabajo:**

- La primera propuesta de la imagen de navegación no respetaba el sistema de imágenes del proyecto.
- La responsable del proyecto señaló que todas las imágenes debían mantener el elemento `<picture>` con sus tres formatos: AVIF, WebP y PNG.
- Se recordó la importancia de comprobar las rutas relativas según la ubicación de cada HTML.
- Se estableció que los estilos específicos de cada ficha deben limitarse mediante clases modificadoras para evitar cambios no deseados en otras páginas.

**Forma de trabajo:**

Las IA proponen y entregan el código en el chat. La responsable del proyecto lo revisa, adapta y copia manualmente. Las IA no modifican directamente los archivos del repositorio.

La responsable del proyecto realiza manualmente los cambios en Markdown y las operaciones de Git.

**Reglas nuevas:**

- Mantener el sistema `<picture>` con AVIF, WebP y PNG.
- Respetar las rutas relativas según la ubicación de cada HTML.
- No modificar el header ni el footer comunes sin autorización.
- Limitar los estilos específicos de una ficha mediante clases modificadoras para evitar cambios en otras páginas.
- Comprobar los cambios visualmente antes de considerarlos terminados.

**Estado al finalizar la sesión:**

La ficha de Bilbao tiene preparada su estructura HTML y una primera propuesta de estilos CSS. Queda revisar visualmente los tamaños y la distribución de los contenedores.

Claude ha revisado y corregido algunos detalles de cuatro fichas de libros. Queda pendiente revisar las demás fichas de `leer_cards_info/`.

### Sesión del 20 de diciembre de 2026: revisión de Explorar y HTML

**Agente utilizado:** Agente 4 (Maquetadora de páginas) / revisión de HTML.

**Herramienta:** ChatGPT — GPT-6.

**Hora de finalización:** 01:30.

**Tareas realizadas:**

- Revisión de todos los HTML.
- Revisión del apartado Explorar y de las fichas individuales de lugares.
- Preparación del HTML de Kyoto utilizando Bilbao como plantilla.

**Cambios realizados manualmente por la responsable del proyecto:**

- Añadió manualmente JOMO y su subtítulo en las fichas de lugares, utilizando las clases comunes `ver-cards__contenido`, `ver-cards__titulo` y `ver-cards__subtitulo`.
- Añadió manualmente clases específicas a los elementos `<picture>` para facilitar la adaptación individual de las imágenes.
- Añadió manualmente el favicon en las páginas que fue revisando.
- Eliminó `js/home.js` porque estaba vacío.

**Forma de trabajo:**

La IA entregó propuestas y código en el chat. La responsable del proyecto revisó, adaptó y copió manualmente. No se modificaron archivos directamente.

### Sesión del 20 de diciembre de 2026: revisión técnica puntual (OpenCode)

**Agente utilizado:** Agente 6 (Revisora de calidad).

**Herramienta:** OpenCode — Big Pickle.

**Hora de finalización:** 02:30.

**Tareas realizadas:**

- Revisión del estado de Git desde el último commit (solo comandos de consulta).
- Comprobación de rutas locales, favicon, `h1` y estructura común en HTML.
- Revisión de coherencia del apartado Explorar (Bilbao, Kyoto y Oxford).
- Propuesta de correcciones en chat (HTML/CSS/documentación), sin modificar archivos.

**Forma de trabajo:**

No se modificaron archivos ni se ejecutaron comandos Git de escritura. La responsable del proyecto decide qué incorporar.

### Sesión del 20 de diciembre de 2026: apartado JOMO y revisión responsive

**Agente utilizado:** Agente 4 (Maquetadora de páginas).

**Herramienta:** ChatGPT — GPT-6.

**Trabajo realizado:**

- Desarrollo del apartado JOMO en `jomo.html`, anteriormente llamado `sobre.html`.
- Preparación de la libreta interactiva con cuatro imágenes: cubierta, página A, página B y contraportada.
- Preparación de la interacción para pasar las páginas de la libreta.
- Desarrollo del formulario de contacto.
- Integración de la newsletter utilizando las clases y la estructura de la home.
- Ajuste del movimiento de la cubierta de la libreta: se desplaza ligeramente hacia la izquierda antes de mostrar la siguiente imagen. El resto de las páginas cambia mediante una transición de opacidad.
- Inicio de la revisión responsive de la página de inicio.
- Revisión del movimiento de las imágenes del manifiesto mediante el scroll.

**Cambios realizados manualmente por la responsable del proyecto:**

- Ajuste de la estructura del formulario de contacto.
- Agrupación del título y el texto del formulario en `.jomo__formulario--texto`.
- Ajustes visuales del tamaño de las páginas de la libreta.
- Revisión de las propuestas de código y detección de problemas visuales.

**Revisión responsive de la home:**

Se comenzó a revisar la adaptación de `index.html` a dispositivos móviles.

El primer ajuste solicitado fue colocar los tres apartados de la home en una fila horizontal, en lugar de mostrarlos en columna:

- Películas y series.
- Leer.
- Explorar.

La primera propuesta de CSS para mostrar los tres apartados en tres columnas no funcionó, según indicó la responsable del proyecto. Se replanteó en la sesión siguiente.

**Incidencia detectada en ese momento:**

- Antes de proponer otra solución había que revisar el HTML, CSS y JavaScript relacionados con `.apartados`, `.apartados__lista`, `.apartado` y `.apartado__destino`.
- No se debía modificar el JavaScript del manifiesto para resolver este problema sin comprobar antes qué código controla los apartados.

**Estado al finalizar la sesión:**

El apartado JOMO está desarrollado, incluida la libreta interactiva, el formulario de contacto y la newsletter. La revisión responsive de la home estaba iniciada y se continuó en la sesión siguiente.

**Forma de trabajo:**

La IA entrega las propuestas y el código en el chat. La responsable del proyecto revisa, adapta y aplica manualmente los cambios. No se modifican archivos directamente ni se realizan operaciones de Git.

### Sesión del 20 de diciembre de 2026: revisión responsive de la home

**Agente utilizado:** Agente 4 (Maquetadora de páginas) y Agente 5 (Interacción con JavaScript).

**Herramienta:** ChatGPT — GPT-6.

**Archivos revisados:** `index.html`, `css/index.css` y `js/index.js`.

**Trabajo realizado:**

- Detección de que las imágenes del manifiesto solo aparecen una vez en el HTML y se desplazan mediante JavaScript hacia los apartados.
- Planteamiento de una segunda versión de los apartados para móvil, con destinos independientes para las imágenes (atributo `data-destino-movil`).
- Preparación de CSS para mostrar los apartados originales en escritorio y los nuevos en móvil.
- Preparación de una adaptación de JavaScript para crear copias de las imágenes del manifiesto en los destinos móviles.
- Comportamiento definido: en escritorio, las imágenes originales mantienen su movimiento; en móvil, permanecen en su sitio y las copias aparecen en los apartados inferiores.
- Ajustes adicionales: reducir la newsletter, ampliar el espacio de las carátulas de películas y series, eliminar el desplazamiento lateral de las carátulas seleccionadas en móvil y reducir el texto del footer en pantallas pequeñas.

**Cambios realizados manualmente por la responsable del proyecto:**

- Revisión y aplicación manual de las propuestas de HTML, CSS y JavaScript.
- Comprobación visual en móvil y escritorio: por ahora se ve bien.

**Forma de trabajo:**

La IA entrega las propuestas y el código en el chat. La responsable del proyecto revisa, adapta y aplica manualmente los cambios. No se modifican archivos directamente ni se realizan operaciones de Git.

### Sesión del 20 de diciembre de 2026: auditoría y revisión de calidad

**Agentes utilizados:** Agente 8 (Coordinadora de la auditoría) y Agente 6 (Revisora de calidad).

**Herramientas:** Claude Sonnet 5.5 y OpenCode — Big Pickle.

**Tareas realizadas:**

- Claude preparó los mensajes de auditoría por fases y revisó las respuestas de OpenCode.
- OpenCode (Big Pickle) auditó el proyecto en modo solo lectura:
  - Fase 1: HTML y navegación (42 páginas) y una re-revisión posterior.
  - Fase 2: CSS, JavaScript y responsive (revisión estática, sin navegador).
  - Fase 3: documentación (README, PLAN, AGENTS, skills y prompts).
  - Fase 4: Git y entrega (pendiente de resultado).

**Cambios realizados manualmente por la responsable del proyecto:**

- Corrección de los `h1` duplicados en las fichas, del footer, de las rutas `.jpeg`, del `alt` del hero y del `aria-label` del menú.
- Confirmación de que el favicon correcto es `media/favicon_jomo.svg`.
- Actualización manual de `PLAN.md` y `AGENTS.md`.

**Incidencias detectadas durante el trabajo:**

- El contexto inicial de la auditoría indicaba el favicon como `.jpg` por error. La responsable lo corrigió y el fallo dejó de contar.
- La primera respuesta de Big Pickle mezclaba conteos y gravedades. Se pidió verificar cada conteo con un comando y separar un problema por fila.

**Forma de trabajo:**

La IA audita y propone. La responsable del proyecto decide qué se corrige, aplica los cambios manualmente y realiza los commits y los envíos. No se modificaron archivos ni se hicieron operaciones de Git desde la IA.

## Forma de trabajo con IA

La IA debe:

- Leer primero la documentación y las reglas del proyecto.
- Utilizar los archivos existentes como referencia antes de proponer cambios.
- Respetar el diseño original de Figma.
- Entregar los archivos completos cuando se solicite código HTML, CSS o JavaScript.
- Indicar el nombre y la ubicación de cada archivo.
- Explicar brevemente las partes importantes del código.
- Mantener la coherencia visual y estructural entre todas las páginas.
- Comprobar las rutas relativas según la ubicación de cada HTML.
- Mantener los elementos `<picture>` y los formatos de imagen disponibles.
- Limitar los estilos específicos mediante clases modificadoras cuando corresponda.
- Recomendar una comprobación visual antes de dar por terminado un cambio.
- No modificar directamente los archivos del repositorio.
- No crear ni modificar directamente los archivos de documentación Markdown (`.md`). Puede proporcionar el contenido completo para que la responsable lo revise y lo incorpore manualmente.
- No realizar commits, `push` ni otras operaciones de Git. Puede explicar los pasos y proporcionar los comandos para que la responsable los ejecute manualmente.

La responsable del proyecto debe poder entender, revisar y adaptar todo el código antes de incorporarlo.