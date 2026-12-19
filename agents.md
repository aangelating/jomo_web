# AGENTS.md: roles de IA en el proyecto

Este archivo define los agentes (roles de IA) que han trabajado en `jomo_web` y las reglas que todos deben respetar.

## Reglas comunes para cualquier IA

1. **Antes de empezar**, leer `PLAN.md`, `README.md` y los archivos de `skills/`.
2. **No modificar archivos directamente:** entregar el código por escrito, indicando el nombre de cada archivo.
3. Explicar brevemente qué hace cada parte, utilizando un lenguaje sencillo. La persona responsable viene de Bellas Artes y animación 2D y no tiene experiencia previa en programación.
4. Respetar las buenas prácticas: nombres de archivo sin espacios, mayúsculas ni números; un solo `h1` por página; metodología BEM; custom properties; sin `!important`; unidades relativas (px solo en media queries).
5. **Al final de cada sesión**, entregar un resumen de 5 líneas con lo realizado y lo que queda pendiente para la siguiente IA.
6. La persona responsable revisa, corrige y decide el resultado final.

## Agentes

### Agente 1: Arquitecta del repositorio
- **Rol:** configurar Git, la documentación y la estructura de carpetas.
- **Responsabilidades:** `.gitignore`, `.gitattributes`, `PLAN.md`, `AGENTS.md`, `skills/` y esqueleto de `README.md`.
- **Herramienta usada:** Manual y con Claude sonnet 5.5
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
- **Responsabilidades:** Inicio, Películas y series, Libros, Sobre el blog, fichas individuales y tarjetas.
- **Herramienta usada:** Claude Sonnet 5.5 y Chat GPT-6
- **Sesiones:** 1, 2, 3.

### Agente 5: Interacción con JavaScript
- **Rol:** añadir comportamiento e interactividad.
- **Responsabilidades:** mapa interactivo (Leaflet), animaciones de aparición con `IntersectionObserver` y menú móvil.
- **Herramienta usada:** Claude Sonnet 5.5 y Chat GPT-6
- **Sesiones:** 1, 2, 3.

### Agente 6: Revisora de calidad
- **Rol:** comprobar que se cumplen las buenas prácticas y los requisitos de la PEC.
- **Responsabilidades:** validar HTML, revisar BEM, responsive, Open Graph y accesibilidad básica.
- **Herramienta usada:** [nombre de la IA y modelo].
- **Sesiones:** 7.

## Sesión del 19 de diciembre de 2026

**Agente utilizado:** ChatGPT GPT-6.

**Herramienta:** ChatGPT, mediante conversación.

**Tareas realizadas:**
- Preparación del HTML de las fichas individuales de películas.
- Preparación del HTML de las fichas individuales de series.
- Adaptación de la estructura de las fichas a partir del HTML de referencia de Benjamin Button.
- Organización de las rutas relativas de imágenes y recursos.
- Mantenimiento de la navegación visual entre películas y series.
- Preparación de una estructura común para las fichas de información.

**Forma de trabajo:**

La IA proporciona el código en el chat. La responsable del proyecto lo revisa, realiza los ajustes que considera necesarios y decide qué incorporar. No se modifican archivos directamente.

**¿Hace falta un agente nuevo?**

No. Las tareas realizadas se pueden incluir dentro del agente de maquetación de páginas y desarrollo web existente.

**¿Hace falta una regla nueva?**

No considero necesario crear una regla nueva. Conviene mantener las reglas actuales sobre BEM, rutas relativas, accesibilidad, imágenes y revisión manual del código.