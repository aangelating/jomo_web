# Skill: adaptación responsive

## Objetivo

Adaptar las páginas del proyecto JOMO a distintos tamaños de pantalla, manteniendo el diseño original y evitando que los cambios afecten a otros componentes.

## Principios

- Enfoque mobile first: los estilos base son para móvil y se amplían con `min-width`.
- Meta viewport en todas las páginas: `<meta name="viewport" content="width=device-width, initial-scale=1">`.
- Imágenes con `max-width: 100%` y `height: auto`.
- Probar en móvil, tableta y escritorio con las herramientas del navegador (F12 y modo dispositivo).

## Puntos de ruptura

- Principal: `768px`. Es el único sitio, junto con las media queries, donde se permiten `px`.
- Solo si una página lo necesita: `1100px`. La home no lo usa.

### Estado real del CSS

La auditoría del 20 de diciembre de 2026 encontró en `css/index.css` otros cortes además de 768px: `1024px`, `767px` y dos de `480px`. No hay ninguna media query de `1100px`. La web se ve bien en móvil y escritorio, así que se mantienen. Unificarlos es un ajuste opcional posterior.

## Márgenes de página

- Móvil: `1rem` (16 px).
- Escritorio (desde 768px): `4rem` (64 px).
- Se guarda en la variable `--margen-pagina` dentro de `:root` y se cambia en una media query.

## Navegación

- En móvil, menú plegable con un botón «Menú» (`.header__toggle`) y `aria-expanded` sincronizado.
- Escape cierra el menú y devuelve el foco al botón.
- Desde 768px, el menú se muestra en fila y el botón desaparece.

## Técnica de la home: lienzo con porcentajes

- Desde 768px, el hero es un lienzo con la proporción del Figma (`aspect-ratio: 1440 / 1024`).
- Los elementos se colocan con `position: absolute` usando porcentajes: `left = x ÷ 1440` y `top = y ÷ 1024`.
- Los tamaños de letra usan `clamp()` con `vw`, de modo que a 1440px valen lo mismo que en el Figma.
- En móvil, el mismo contenido se apila en una columna con `display: grid`.

### Apartados de la home en móvil

- En escritorio, las imágenes del manifiesto se mueven con el scroll hasta los apartados.
- En móvil, las imágenes del manifiesto permanecen en su sitio y aparecen copias en los apartados inferiores.
- Los apartados móviles usan destinos propios (atributo `data-destino-movil`); los de escritorio, `data-destino`.
- CSS controla cuál de las dos versiones se ve. JavaScript crea las copias de las imágenes.

## Texto y espacios

- Tamaños con `clamp(mínimo, vw, máximo)` para que escalen sin saltos.
- Nada de alturas fijas en bloques de texto, para que no se corte al ampliar la letra.
- Ningún texto por debajo de `0.75rem` (12 px).
- Los campos de formulario usan `1rem` (16 px) como mínimo, para que iOS no haga zoom al enfocarlos.

## Movimiento

- Respetar `prefers-reduced-motion`: las animaciones se desactivan o quedan en su estado final.
- Pendiente conocido: la biblioteca de Leer (`js/biblioteca.js`) y las esperas de la libreta de JOMO (`js/jomo.js`) todavía no comprueban esta preferencia.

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

### Apartados de la home (resuelta)

El 20 de diciembre de 2026 se intentó colocar los tres apartados de la home en una fila horizontal en móvil. La primera propuesta CSS no funcionó.

Se resolvió con una segunda versión de los apartados para móvil (`data-destino-movil`), comprobada visualmente en móvil y escritorio. No se debe asumir que el JavaScript de las imágenes del manifiesto controla también la disposición de los apartados: hay que comprobar por separado el HTML, el CSS y el JavaScript de cada componente.

### Pendientes

- Zonas táctiles pequeñas en las chinchetas de los mapas y en los campos de newsletter y contacto (objetivo: unos 44 px).
- `prefers-reduced-motion` en la biblioteca y en la libreta.