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
| Un CSS y un JS por página (index.css, index.js) | Más simple de revisar y sin dependencias entre páginas |
| Imágenes en media/ dentro de picture | Requisito mío; permite añadir WebP más adelante |
| Leaflet + OpenStreetMap para el mapa | No necesita clave de API |


## Plan por sesiones
- [ ] Sesión 1: base del repositorio (Git, documentación)
- [ ] Sesión 2: sistema de diseño (variables, base, header y footer)
- [ ] Sesión 3: Inicio y componente tarjeta
- [ ] Sesión 4: Películas y series, Libros y fichas
- [ ] Sesión 5: Lugares con mapa interactivo
- [ ] Sesión 6: Sobre el blog, animaciones, menú móvil, Open Graph, responsive
- [ ] Sesión 7: revisión manual y README final

## Historial

### Sesión 1: [18 diciembre 2026]
- **IA usada:** Claude Sonet 5.5 bajo 
- **Qué se hizo:** 
.gitignore, .gitattributes, PLAN.md, AGENTS.md, skills/ y esqueleto del README.
primera versión de la home con CSS y JS por archivos separados.
lectura del Figma real (HOME - a), nuevo index.html, index.css (con :root) e index.js. Animación de imágenes con scroll, puntos al hover, footer en bucle, menú móvil y newsletter.
- **Revisado y cambiado por mí:** la IA supuso Timeless Serif y una paleta cálida que no estaban en mi Figma. Lo corregí aportando las fuentes reales.
revisar contra el Figma, alt del banner, URLs de Open Graph, y resto de páginas.
detecté y corregí nombres mal escritos (`promts`, `libos.html`), renombré `skill` a `skills`, eliminé el `home.js` antiguo y asigné `home_first.png` y `home_second.png` a las dos fotos del hero. 

### Sesión 2: [19 de diciembre de 2026]

**IA utilizada:** ChatGPT — GPT-6.  
**Hora de finalización:** 14:00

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

- **Pendiente:**

- Revisar las fichas en el navegador y comprobar que todas las imágenes cargan correctamente.
- Comprobar las rutas relativas de las imágenes, CSS, JavaScript y enlaces.
- Revisar que el tamaño del título y el resto de proporciones coincidan con Figma.
- Completar las opiniones personales de las fichas.
- Revisar la home contra Figma.
- Rellenar el `alt` de la primera foto del hero y las URL de Open Graph.
- Crear las páginas `peliculas.html`, `libros.html`, `lugares.html` y `sobre.html`, cada una con su CSS y su JS.