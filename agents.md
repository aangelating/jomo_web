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

### CSS y JavaScript

- Mantener la organización de archivos compartidos del proyecto.
- Utilizar `css/index.css` como hoja de estilos común.
- Utilizar `js/index.js` como archivo JavaScript común.
- No crear archivos CSS o JS adicionales sin que sea necesario y sin consultarlo previamente.
- Respetar las custom properties y las clases BEM existentes.

### Imágenes

- Utilizar elementos `<picture>` para las imágenes.
- Respetar los nombres de archivo y las rutas proporcionadas.
- Utilizar los formatos disponibles (AVIF, WebP y PNG/JPG).
- No sustituir un elemento `<picture>` por un `<img>` aislado.

### Rutas relativas

- Comprobar la ubicación del archivo HTML antes de proponer o corregir una ruta.
- Recordar que las rutas relativas se calculan desde la ubicación del HTML.
- No asumir que una ruta que funciona desde la raíz del proyecto también funciona desde una subcarpeta.
- Comprobar las rutas de CSS, JavaScript, imágenes y enlaces de navegación.
- Mantener los nombres de archivo y carpetas exactamente como los proporciona la responsable del proyecto.
- Antes de entregar una corrección, comprobar que las rutas corresponden a la estructura real del proyecto.
- No modificar otras partes del HTML cuando la tarea solicitada sea únicamente corregir rutas.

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
- **Responsabilidades:** Inicio, películas y series, libros, sobre el blog, fichas individuales y tarjetas.
- **Herramienta usada:** Claude Sonnet 5.5 y ChatGPT GPT-6.
- **Sesiones:** 1, 2 y 3.

### Agente 5: Interacción con JavaScript

- **Rol:** añadir comportamiento e interactividad.
- **Responsabilidades:** mapa interactivo (Leaflet), animaciones de aparición con `IntersectionObserver` y menú móvil.
- **Herramienta usada:** Claude Sonnet 5.5 y ChatGPT GPT-6.
- **Sesiones:** 1, 2 y 3.

### Agente 6: Revisora de calidad

- **Rol:** comprobar que se cumplen las buenas prácticas y los requisitos de la PEC.
- **Responsabilidades:** validar HTML, revisar BEM, responsive, Open Graph y accesibilidad básica.
- **Herramienta usada:** pendiente de definir.
- **Sesiones:** 7.

## Sesiones de trabajo

### Sesión del 19 de diciembre de 2026 — Apartado Ver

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

### Sesión del 19 de diciembre de 2026 — Apartado Leer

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
- No modificar directamente los archivos del repositorio.
- No crear ni modificar directamente los archivos de documentación Markdown (`.md`). Puede proporcionar el contenido completo para que la responsable lo revise y lo incorpore manualmente.
- No realizar commits, `push` ni otras operaciones de Git. Puede explicar los pasos y proporcionar los comandos para que la responsable los ejecute manualmente.

La responsable del proyecto debe poder entender, revisar y adaptar todo el código antes de incorporarlo.