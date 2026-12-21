# SEO y metadatos Open Graph

## Objetivo

Mantener los metadatos de cada página completos y coherentes para los buscadores y para las vistas previas al compartir enlaces.

## Etiquetas obligatorias

Cada página HTML debe incluir:

- `title`.
- `meta name="description"`.
- `og:type`.
- `og:url`.
- `og:title`.
- `og:description`.
- `og:image`.
- `twitter:card`.
- `twitter:url`.
- `twitter:title`.
- `twitter:description`.
- `twitter:image`.

## Títulos

El contenido de `og:title` y `twitter:title` debe coincidir exactamente con el contenido de `<title>`.

## Descripciones

Las descripciones deben representar el contenido real de la página.

No inventar información ni utilizar la descripción de otra ficha.

## URL

La URL debe ser absoluta y utilizar el dominio publicado:

`https://jomo-zeta.vercel.app/`

La home utiliza:

`https://jomo-zeta.vercel.app/`

Las demás páginas deben añadir la ruta real del archivo HTML.

Ejemplo para `ver_cards_info/oni.html`:

```html
<meta property="og:url" content="https://jomo-zeta.vercel.app/ver_cards_info/oni.html">
<meta name="twitter:url" content="https://jomo-zeta.vercel.app/ver_cards_info/oni.html">
```

No dejar marcadores de ejemplo como `[URL-DE-TU-WEB]` ni nombres ficticios como `NOMBRE-IMAGEN`.

## Imágenes

La imagen de `og:image` y de `twitter:image` debe existir en `media/` y utilizarse con su ruta real.

Si la imagen indicada no existe o su ruta es incorrecta, la tarjeta al compartir el enlace puede mostrar una imagen rota o no mostrar ninguna imagen.

## Comprobación

Antes de dar una página por terminada:

1. Comprobar que hay un solo `<title>` y una sola descripción por página.
2. Comprobar que `og:title` y `twitter:title` coinciden con `<title>`.
3. Comprobar que `og:url` y `twitter:url` contienen la URL absoluta correcta de la página publicada.
4. Comprobar que la imagen indicada en `og:image` y `twitter:image` existe.
5. Comprobar que no quedan marcadores de ejemplo.
6. Si se puede, comprobar cómo se ve la tarjeta al compartir el enlace.

## Estado de la revisión

El 21 de diciembre de 2026 se comprobó que las 42 páginas tenían favicon correcto y 42 imágenes Open Graph/Twitter con respuesta HTTP 200. Las fuentes externas y Remixicon también respondieron correctamente.

La responsable ha comprobado visualmente la apariencia de las tarjetas al compartir los enlaces en redes sociales en la revisión final del 21 de diciembre de 2026.