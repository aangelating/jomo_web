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