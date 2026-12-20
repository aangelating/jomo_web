# Skill: HTML correcto

## Estructura

- Un solo `h1` por página; el resto de títulos en orden (`h2`, `h3`), sin saltos de nivel.
- Estructura semántica: `header`, `nav`, `main`, `section`, `article`, `footer`.
- `lang="es"` en la etiqueta `html`.
- `<title>` único y descriptivo, `meta description` y `meta viewport` en todas las páginas.
- Cada `section` lleva su título.

## Imágenes

- Todas las imágenes con `alt` descriptivo (vacío solo si son decorativas).
- Imágenes dentro de `<picture>` con AVIF, WebP y PNG o JPG de respaldo.

## Menú principal

- Las mismas 5 entradas en todas las páginas, con la ruta correcta según la profundidad.
- `<nav class="nav" id="menu" aria-label="Principal">` igual en todas las páginas.
- Botón `.header__toggle` con `aria-expanded` y `aria-controls="menu"`.
- En la entrada de la sección actual: `aria-current="page"` y la clase `nav__link--activo`.

## Enlaces

- Con texto comprensible (nada de "pulsa aquí").
- Sin `href="#"` ni `href=""`.
- `footer__marca` es un `<p>`, no un enlace.

## Antes de entregar

- Validar las páginas en https://validator.w3.org.
- Comprobar que no hay etiquetas sin cerrar ni `id` repetidos.
- Open Graph: ver `skills/seo-og.md`.