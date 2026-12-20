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

# Responsive

## Objetivo

Adaptar las páginas del proyecto JOMO a distintos tamaños de pantalla, manteniendo el diseño original y evitando que los cambios afecten a otros componentes.

## Antes de modificar el responsive

1. Revisar el HTML del componente.
2. Localizar todas las reglas CSS que afectan a sus clases.
3. Comprobar el orden de las reglas y las media queries.
4. Revisar si el comportamiento depende también de JavaScript.
5. Identificar qué elementos deben cambiar de posición o tamaño.

## Reglas de trabajo

- No modificar el header ni el footer si no se ha pedido.
- No cambiar componentes que no forman parte del ajuste solicitado.
- No añadir reglas CSS sin comprobar las existentes.
- No modificar JavaScript que controla otro componente para solucionar un problema de maquetación.
- Mantener las clases BEM del proyecto.
- Utilizar las variables CSS existentes siempre que sea posible.
- Evitar duplicar reglas.
- Entregar el código completo de la parte modificada cuando se solicite.

## Comprobación

Después de cada cambio:

1. Revisar el resultado en escritorio.
2. Revisar el resultado en móvil.
3. Comprobar que los elementos no se solapan.
4. Comprobar que los tamaños y las proporciones son correctos.
5. Confirmar que las animaciones existentes siguen funcionando.
6. No considerar el problema resuelto hasta que la responsable del proyecto lo haya comprobado visualmente.

## Incidencias conocidas

### Apartados de la home

El 20 de diciembre de 2026 se intentó colocar los tres apartados de la home en una fila horizontal en móvil.

La propuesta CSS no funcionó. El problema sigue pendiente de revisión.

No se debe asumir que el JavaScript de las imágenes del manifiesto controla también la disposición de los apartados. Hay que comprobar por separado el HTML, el CSS y el JavaScript que intervienen en cada componente.