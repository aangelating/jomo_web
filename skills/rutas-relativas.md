# Rutas relativas en el proyecto JOMO

## Objetivo

Evitar errores al enlazar archivos HTML, CSS, JavaScript, imágenes y otros recursos desde páginas que están dentro de subcarpetas.

## Regla principal

Antes de escribir o corregir una ruta, hay que comprobar dónde está guardado el archivo HTML y dónde está el recurso al que quiere acceder.

Las rutas relativas se calculan desde la ubicación del archivo HTML, no desde la raíz del proyecto.

## Ejemplo: páginas dentro de leer_cards_info/

Las fichas individuales de libros están dentro de la carpeta `leer_cards_info/`.

Desde una ficha situada en esa carpeta, las rutas a recursos de la raíz del proyecto deben subir un nivel:

- CSS: `../css/index.css`
- JavaScript: `../js/index.js`
- Home: `../index.html`
- Ver: `../ver.html`
- Libros: `../libros.html`
- Lugares: `../lugares.html`
- Sobre: `../sobre.html`

Las imágenes del apartado Leer se enlazan desde:

`../media/leer/`

Las portadas se encuentran en:

`../media/leer/leer_cover/`

## Imágenes

Mantener el elemento `<picture>` para ofrecer varios formatos de imagen.

Orden recomendado:

1. AVIF.
2. WebP.
3. PNG o JPG como alternativa.

Ejemplo:

```html
<picture class="ficha__picture">
  <source srcset="../media/leer/leer_cover/alquimista.avif" type="image/avif">
  <source srcset="../media/leer/leer_cover/alquimista.webp" type="image/webp">
  <img src="../media/leer/leer_cover/alquimista.jpg" alt="Portada de El alquimista">
</picture>
```

## Comprobaciones antes de entregar una página

- Comprobar la ubicación real del HTML.
- Comprobar la ubicación real de cada imagen.
- Revisar las rutas de CSS y JavaScript.
- Revisar los enlaces del encabezado y del pie de página.
- Comprobar que los nombres de archivo coinciden exactamente, incluidas las mayúsculas y minúsculas.
- No cambiar rutas que ya funcionan sin comprobar antes su ubicación.
- Mantener la estructura común de las páginas.

## Responsabilidad de la IA

La IA debe comprobar la ubicación de los archivos antes de proponer rutas.

No debe asumir que una ruta válida desde la raíz también funciona desde una subcarpeta.

Debe entregar el HTML completo cuando la responsable del proyecto lo solicite, sin modificar directamente los archivos.