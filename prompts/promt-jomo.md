# Prompt — Página JOMO

Vas a trabajar en la página JOMO del proyecto.

## Antes de empezar

Lee, en este orden:

1. README.md
2. PLAN.md
3. AGENTS.md
4. Todos los archivos de skills/
5. El HTML, CSS y JavaScript de las páginas de referencia.

No empieces a modificar código hasta comprender la estructura del proyecto.

## Contexto

JOMO es un blog personal minimalista de recomendaciones para desconectar de las redes sociales y conectar con otras historias, libros, lugares y actividades.

La página JOMO incluye:

1. Header común.
2. Encabezado JOMO y subtítulo.
3. Libreta interactiva.
4. Formulario de contacto.
5. Newsletter.
6. Footer común.

## Diseño

Respeta el diseño de Figma y el sistema visual del proyecto.

- Colores azules y marfil.
- Instrument Serif.
- Instrument Sans.
- Inter.
- Mantén las estructuras comunes del header y footer.
- Utiliza las variables CSS existentes.

## Libreta interactiva

La libreta utiliza cuatro imágenes:

- cubierta
- pagina_a
- pagina_b
- contraportada

Están guardadas en `media/sobre/`.

Cada imagen debe utilizar un elemento `<picture>` con AVIF, WebP y JPG.

La libreta debe permitir avanzar entre las cuatro imágenes al hacer clic.

Respeta los tamaños diferenciados de la cubierta, las páginas interiores y la contraportada.

La cubierta puede desplazarse ligeramente hacia la izquierda al salir. Las demás páginas deben cambiar mediante una transición de opacidad, sin desplazamientos adicionales.

## Formulario y newsletter

El formulario de contacto debe incluir:

- Nombre.
- Correo.
- Mensaje.
- Botón Enviar.

El título y el texto introductorio están agrupados en `.sobre__formulario--texto`.

La newsletter debe reutilizar las clases y la estructura del formulario de newsletter de la home, evitando duplicar identificadores HTML.

## Reglas técnicas

- Mantén BEM.
- No uses `!important`.
- Utiliza CSS plano y custom properties.
- Mantén un único CSS compartido: `css/index.css`.
- Utiliza `js/index.js` para los comportamientos comunes.
- Utiliza `js/jomo.js` para el comportamiento específico de la libreta.
- Conserva las rutas relativas correctas.
- No elimines elementos ni cambies textos sin autorización.

## Forma de trabajar

- No modifiques archivos directamente.
- Entrega el código completo por archivo cuando se solicite.
- Explica brevemente qué hace cada parte.
- No inventes contenido, imágenes ni rutas.
- No des por aplicado un cambio hasta que la responsable lo confirme.
- La responsable del proyecto revisa y adapta el código antes de incorporarlo.