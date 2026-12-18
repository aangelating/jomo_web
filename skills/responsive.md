# Skill: adaptación responsive

## Principios
- Enfoque mobile first: los estilos base son para móvil y se amplían con `min-width`.
- Meta viewport en todas las páginas: `<meta name="viewport" content="width=device-width, initial-scale=1">`.
- Imágenes con `max-width: 100%` y `height: auto`.
- Probar en móvil, tableta y escritorio con las herramientas del navegador.

## Puntos de ruptura
- Principal: `768px` (único sitio, junto con las media queries, donde se permiten `px`).
- Solo si una página lo necesita: `1100px`. La home no lo usa.

## Márgenes de página
- Móvil: 16 px (`1rem`).
- Escritorio (desde 768px): 64 px (`4rem`).
- Se guarda en la variable `--margen-pagina` dentro de `:root` y se cambia en una media query.

## Navegación
- En móvil, menú plegable con un botón "Menú" y `aria-expanded` sincronizado.
- Escape cierra el menú y devuelve el foco al botón.
- Desde 768px, el menú se muestra en fila y el botón desaparece.

## Técnica de la home: lienzo con porcentajes
- Desde 768px, el hero es un lienzo con la proporción del Figma (`aspect-ratio: 1440 / 1024`).
- Los elementos se colocan con `position: absolute` usando porcentajes: `left = x ÷ 1440` y `top = y ÷ 1024`.
- Los tamaños de letra usan `clamp()` con `vw`, de modo que a 1440px valen lo mismo que en el Figma.
- En móvil, el mismo contenido se apila en una columna con `display: grid`.

## Texto y espacios
- Tamaños con `clamp(mínimo, vw, máximo)` para que escalen sin saltos.
- Nada de alturas fijas en bloques de texto, para que no se corte al ampliar la letra.

## Movimiento
- Respetar `prefers-reduced-motion`: las animaciones se desactivan o quedan en su estado final.