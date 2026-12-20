# Skill: metaetiquetas y favicon

## En el `head` de cada página

- `<meta charset="UTF-8">` y `<meta name="viewport" content="width=device-width, initial-scale=1">`.
- `<title>` único y descriptivo.
- `<meta name="description" content="...">`.
- Favicon, según la profundidad de la página.
- Open Graph: `og:title`, `og:description`, `og:type`, `og:url` y `og:image`.

## Favicon

El archivo real es `media/favicon_jomo.svg` (tipo `image/svg+xml`).

- Páginas en la raíz (`index.html`, `jomo.html`, etc.):
  `<link rel="icon" href="media/favicon_jomo.svg" type="image/svg+xml">`
- Páginas dentro de una subcarpeta (`lugares/`, `ver_cards_info/`, `leer_cards_info/`):
  `<link rel="icon" href="../media/favicon_jomo.svg" type="image/svg+xml">`

## Open Graph

`og:url` y `og:image` necesitan una dirección completa (empieza por `https://`), no una ruta relativa.

Bloque de ejemplo para una página:

    <meta property="og:title" content="Título de la página">
    <meta property="og:description" content="Descripción breve">
    <meta property="og:type" content="website">
    <meta property="og:url" content="[URL-DE-TU-WEB]/pagina.html">
    <meta property="og:image" content="[URL-DE-TU-WEB]/media/imagen.jpg">

### Estado actual (pendiente de publicar)

- 10 de las 42 páginas tienen las 5 etiquetas, con el marcador `[URL-DE-TU-WEB]`.
- 32 páginas no tienen las 5 etiquetas.
- El marcador se sustituye una sola vez, cuando la web esté publicada, con buscar y reemplazar en todo el proyecto.

## Comprobación

- Ninguna página debe quedar con `[URL-DE-TU-WEB]` después de publicar.
- Las 42 páginas deben tener el mismo favicon, con la ruta correcta según su carpeta.