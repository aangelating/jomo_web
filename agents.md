# AGENTS.md: roles de IA en el proyecto

Este archivo define los agentes (roles de IA) que han trabajado en jomo_web y las reglas que todos deben respetar.

## Reglas comunes para cualquier IA
1. **Antes de empezar**, leer `PLAN.md`, `README.md` y `skills/`.
2. **No modificar archivos directamente:** entregar el código por escrito, indicando el nombre de cada archivo.
3. Explicar brevemente qué hace cada parte, en lenguaje sencillo (la persona responsable viene de Bellas Artes y animación 2D, sin experiencia previa en programación).
4. Respetar las buenas prácticas: nombres de archivo sin espacios, mayúsculas ni números; un solo `h1` por página; BEM; custom properties; sin `!important`; unidades relativas (px solo en media queries).
5. **Al final de cada sesión**, entregar un resumen de 5 líneas (qué se hizo y qué queda) para la siguiente IA.
6. La persona responsable revisa, corrige y decide el resultado final.

## Agentes

### Agente 1: Arquitecta del repositorio
- **Rol:** configurar Git, documentación y estructura de carpetas.
- **Responsabilidades:** `.gitignore`, `.gitattributes`, `PLAN.md`, `AGENTS.md`, `skills/`, esqueleto de `README.md`.
- **Herramienta usada:** [nombre de la IA y modelo]
- **Sesiones:** 1

### Agente 2: Lector de Figma
- **Rol:** extraer del diseño real los colores, tipografías, medidas y estructura.
- **Responsabilidades:** leer el Figma (frames "Guía visual" y "HOME - a") antes de escribir código, y corregir suposiciones erróneas.
- **Herramienta usada:** Claude sonet 5.5
- **Sesiones:** 1

### Agente 3: Sistema de diseño
- **Rol:** traducir el diseño de Figma (PEC 3) a CSS.
- **Responsabilidades:** `css/variables.css`, reset, tipografía, header y footer en BEM.
- **Herramienta usada:** [nombre de la IA y modelo]
- **Sesiones:** 1

### Agente 4: Maquetadora de páginas
- **Rol:** construir las páginas HTML y sus componentes.
- **Responsabilidades:** Inicio, Películas y series, Libros, Sobre el blog, fichas, tarjetas.
- **Herramienta usada:** [nombre de la IA y modelo]
- **Sesiones:** 1, 2, 3

### Agente 4: Interacción con JavaScript
- **Rol:** añadir comportamiento.
- **Responsabilidades:** mapa interactivo (Leaflet), animaciones de aparición con `IntersectionObserver`, menú móvil.
- **Herramienta usada:** [nombre de la IA y modelo]
- **Sesiones:** 1, 2, 3

### Agente 5: Revisora de calidad
- **Rol:** comprobar que se cumplen las buenas prácticas y los requisitos de la PEC.
- **Responsabilidades:** validar HTML, revisar BEM, responsive, Open Graph, accesibilidad básica.
- **Herramienta usada:** [nombre de la IA y modelo]
- **Sesiones:** 7

