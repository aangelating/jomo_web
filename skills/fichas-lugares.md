# Fichas de lugares

## Alcance de esta entrega

Solo hay tres ciudades: Bilbao (España), Kyoto (Japón) y Oxford (Reino Unido). El resto de ciudades se han descartado.

- Hay una sola chincheta activa por país en el mapa de cada país.
- No se desarrollan fichas de otras ciudades.
- Las fichas están en `lugares/bilbao.html`, `lugares/kyoto.html` y `lugares/oxford.html`.

## Estructura

Las fichas individuales de lugares siguen la estructura general de las fichas de libros, películas y series.

Deben conservar:

- Header común.
- Navegación principal.
- Encabezado JOMO con las clases comunes `ver-cards__contenido`, `h1.ver-cards__titulo` (JOMO) y `p.ver-cards__subtitulo`.
- Subtítulo «Joy of Missing Out, desconectar para conectar».
- Botón o enlace para volver a Explorar.
- Imagen principal dentro de `<picture>` (AVIF, WebP y PNG o JPG).
- Información del lugar.
- Footer común.

## Información

La ficha de una ciudad puede incluir:

- Nombre de la ciudad.
- Comunidad autónoma, región o país.
- Introducción.
- Sitios que visitar.
- Sitios donde comer.

El contenido debe proceder de la información proporcionada y aprobada por la responsable del proyecto.

No añadir lugares, direcciones, horarios, precios, enlaces ni datos externos sin autorización.

## Diseño

La propuesta de diseño para Bilbao utiliza:

- Imagen principal en el lado izquierdo.
- Información en el lado derecho.
- Nombre de la ciudad como título.
- Región o comunidad como subtítulo más pequeño y azul.
- Textos con alineación justificada.
- Dos columnas para «Sitios que visitar» y «Sitios donde comer».
- Línea divisoria fina en azul entre ambas columnas.
- Adaptación responsive para móvil.

## CSS

Los estilos específicos de las fichas de lugares deben utilizar clases modificadoras.

Clases reales del proyecto:

- `section.ficha.ficha--viaje`: la sección principal de las tres fichas.
- `ficha__picture--bilbao`, `ficha__picture--kyoto` y `ficha__picture--oxford`: ajustes propios de cada imagen.

De esta forma se evita modificar accidentalmente las fichas de libros, películas y series. Las tres fichas deben usar la misma clase `ficha--viaje`.

## Responsive

En pantallas pequeñas:

- La imagen y la información se colocan verticalmente.
- Los apartados de lugares pasan a una sola columna.
- La línea divisoria vertical se sustituye por una línea horizontal.

## Revisión

Antes de dar una ficha por terminada:

1. Comprobar las rutas (la ficha está en `lugares/`, así que sube un nivel con `../`).
2. Comprobar las imágenes.
3. Revisar el texto.
4. Comparar el diseño con las decisiones aprobadas.
5. Comprobar escritorio y móvil.
6. Comprobar que la ficha usa `ficha--viaje` y un solo `h1`.