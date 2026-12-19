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

