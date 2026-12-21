# Rutas relativas en el proyecto JOMO

No hay que asumir que todas las páginas necesitan las mismas rutas: dependen de su ubicación.

Cuando la tarea sea únicamente corregir rutas, no se deben modificar otras partes del HTML.

## Objetivo

Evitar errores al enlazar archivos HTML, CSS, JavaScript, imágenes y otros recursos desde páginas que están dentro de subcarpetas.

## Regla principal

Antes de escribir o corregir una ruta, hay que comprobar dónde está guardado el archivo HTML y dónde está el recurso al que quiere acceder.

Las rutas relativas se calculan desde la ubicación del archivo HTML, no desde la raíz del proyecto.

- `./` indica la carpeta actual.
- `../` sube un nivel en la estructura de carpetas.
- `../../` sube dos niveles.

No hay que asumir que todas las páginas necesitan las mismas rutas: dependen de su ubicación.

## Páginas en la raíz del proyecto

Las páginas de la raíz (`index.html`, `ver.html`, `peliculas_card.html`, `series_card.html`, `libros.html`, `lugares.html` y `jomo.html`) no suben ningún nivel:

- CSS: `css/index.css`
- JavaScript: `js/index.js`
- Favicon: `media/favicon_jomo.svg`

## Ejemplo: páginas dentro de `leer_cards_info/`

Las fichas individuales de libros están dentro de la carpeta `leer_cards_info/`.

Desde una ficha situada en esa carpeta, las rutas a recursos de la raíz del proyecto deben subir un nivel:

- CSS: `../css/index.css`
- JavaScript: `../js/index.js`
- Favicon: `../media/favicon_jomo.svg`
- Home: `../index.html`
- Ver: `../ver.html`
- Libros: `../libros.html`
- Lugares: `../lugares.html`
- JOMO: `../jomo.html`

Las imágenes del apartado Leer se enlazan desde:

`../media/leer/`

Las portadas se encuentran en:

`../media/leer/leer_cover/`

Las fichas de `ver_cards_info/` siguen la misma regla: suben un nivel (`../`).

## Ejemplo: páginas dentro de `lugares/`

Las páginas del apartado Explorar están dentro de la carpeta `lugares/`, todas al mismo nivel y sin subcarpetas:

- `lugares/espana.html`
- `lugares/japon.html`
- `lugares/reino_unido.html`
- `lugares/bilbao.html`
- `lugares/kyoto.html`
- `lugares/oxford.html`

Desde un archivo situado en `lugares/`, las rutas a recursos de la raíz del proyecto deben subir un nivel:

- CSS: `../css/index.css`
- JavaScript: `../js/index.js`
- Favicon: `../media/favicon_jomo.svg`
- Home: `../index.html`
- Ver: `../ver.html`
- Libros: `../libros.html`
- Lugares: `../lugares.html`
- JOMO: `../jomo.html`

Las imágenes del apartado Explorar se enlazan desde:

`../media/explorar/`

Ejemplos reales:

- Mapa de España: `../media/explorar/espana.avif`
- Imagen de Bilbao: `../media/explorar/espana/bilbao.avif`
- Imagen de Kyoto: `../media/explorar/japon/kyoto.avif`
- Imagen de Oxford: `../media/explorar/reino_unido/oxford.avif`

Las carpetas y los archivos no llevan ñ: se escribe `espana`, no `españa`.

Si en el futuro una página se guarda dentro de una subcarpeta adicional, habrá que recalcular las rutas y subir un nivel más (`../../`).

## Imágenes

Mantener el elemento `<picture>` para ofrecer varios formatos de imagen.

Orden recomendado:

1. AVIF.
2. WebP.
3. PNG o JPG como alternativa.

Ejemplo para una ficha dentro de `leer_cards_info/`:

```html
<picture class="ficha__picture">
  <source srcset="../media/leer/leer_cover/alquimista.avif" type="image/avif">
  <source srcset="../media/leer/leer_cover/alquimista.webp" type="image/webp">
  <img src="../media/leer/leer_cover/alquimista.jpg" alt="Portada de El alquimista">
</picture>
```

## Comprobación

Antes de dar una página por terminada:

1. Abrir la página con Live Server y comprobar que cargan el CSS, el JavaScript y las imágenes.
2. Comprobar que cada enlace del menú lleva a la página correcta.
3. Comprobar que la extensión de cada imagen coincide con la del archivo real (`.jpg` o `.jpeg`).