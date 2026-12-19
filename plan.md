# PLAN.md: historial del proyecto

Registro de todo lo que se ha hecho, en orden. Se actualiza al final de cada sesión.

## Datos del proyecto

- **Proyecto:** jomo_web, blog personal minimalista de recomendaciones
- **Asignatura:** Diseño web, PEC 06 (proyecto con IA)
- **Entrega:** 22 de diciembre de 2026
- **Diseño en Figma:** https://www.figma.com/design/4GqdOYLePmRHZNHoZLq8Mb/Blog_dise%C3%B1o?node-id=0-1&t=fAv18TbPaaaVSN5n-1
- **Repositorio:** https://github.com/aangelating/jomo_web

## Decisiones tomadas

| Decisión | Motivo |
|---|---|
| CSS plano con custom properties (sin Sass) | Más fácil de entender y revisar sin experiencia previa |
| Metodología BEM | Requisito del proyecto, clases predecibles |
| Paleta azul/marfil (#4A88C4, #70B8FC, #FBF7EF, #FFFFFF, #244F78) | Es la del Figma real. La paleta cálida inicial era un error del contexto |
| Fuentes Instrument Serif, Instrument Sans e Inter (Google Fonts) | Son las del Figma. Timeless Serif descartada |
| Un CSS y un JS compartidos para todo el proyecto (`css/index.css` y `js/index.js`) | Facilita el mantenimiento y evita duplicar estilos y comportamientos |
| Imágenes en `media/` dentro de elementos `<picture>` | Requisito mío; permite utilizar distintos formatos de imagen |
| Leaflet + OpenStreetMap para el mapa | No necesita clave de API |
| Mantener el mismo header y footer en todas las páginas | Para conservar una estructura visual común y evitar diferencias entre archivos HTML |
| Gestión manual de documentación y Git | Yo creo y modifico los archivos `.md` y realizo manualmente los commits y los envíos al repositorio |

## Plan por sesiones

- [x] Sesión 1: base del repositorio (Git, documentación)
- [x] Sesión 2: sistema de diseño (variables, base, header y footer)
- [x] Sesión 3: Inicio y componente tarjeta
- [x] Sesión 4: Películas y series, Libros y fichas
- [ ] Sesión 5: Lugares con mapa interactivo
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