# Fichas de información · JOMO

## Objetivo

Crear las fichas individuales de películas y series manteniendo una estructura visual común. Hay 9 fichas de películas y 10 de series, todas dentro de `ver_cards_info/`.

## Estructura general

Cada ficha debe conservar:

- El header compartido del proyecto.
- El footer compartido del proyecto.
- La navegación visual entre películas y series.
- El contenido principal específico de cada película o serie.

No se debe añadir un enlace de vuelta adicional. La navegación entre películas y series debe mantenerse como en el diseño de referencia.

## HTML

Cada ficha debe tener:

- Un único `h1` por ficha. Hay 19 fichas en total: 9 de películas y 10 de series.
- Una imagen principal dentro de un elemento `<picture>`.
- Los datos principales de la obra.
- Un apartado de sinopsis.
- Un apartado de valoración personal.
- Un apartado de opinión personal.

Utilizar encabezados semánticos en orden (`h1`, `h2`) y mantener las clases con metodología BEM.

## Imágenes

Las imágenes deben utilizar `<picture>` con este orden:

1. AVIF.
2. WebP.
3. Imagen de respaldo.

Las rutas deben ser relativas a la ubicación de cada ficha (suben un nivel: `../media/...`).

Carpeta de imágenes de películas:

`media/ver/peliculas/info/`

Carpeta de imágenes de series:

`media/ver/series/series_card/`

Comprobar que los nombres y las extensiones coinciden con los archivos reales. Algunas imágenes de respaldo son `.jpeg` y no `.jpg` (por ejemplo `gilmor`, `oni`, `this_is_us`, `intocable` y `eduardo_manostijeras`).

## Navegación

La navegación visual debe mantener los botones de películas y series.

Los enlaces deben apuntar a las páginas de selección de cada categoría: `../peliculas_card.html` y `../series_card.html`.

## Contenido

Incluir información relevante y contrastada:

- Año o periodo de emisión.
- Género.
- País.
- Dirección o creación.
- Duración, en películas.
- Temporadas y episodios, en series cuando corresponda.
- Sinopsis.
- Valoración personal.

No inventar opiniones personales. Dejar el apartado preparado para que la responsable del proyecto escriba su propia opinión.

No inventar plataformas disponibles ni datos que no estén confirmados.

## Valoraciones

Utilizar una escala de una a cinco estrellas.

Mostrar la valoración con estrellas y añadir un `aria-label` que indique la puntuación.

## Revisión

Antes de dar una ficha por terminada, comprobar:

- Que carga la imagen.
- Que funcionan los enlaces.
- Que las rutas relativas son correctas.
- Que el header y el footer se mantienen.
- Que solo existe un `h1`.
- Que el contenido se adapta a móvil y escritorio.
- Que el diseño coincide con Figma.
- La auditoría del 20 de diciembre corrigió los `h1` duplicados en las 19 fichas. Ahora hay un solo `h1` por ficha.

La responsable del proyecto debe revisar y comprender el código antes de incorporarlo.