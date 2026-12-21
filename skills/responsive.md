# Responsive

## Objetivo

Mantener la web adaptable a móviles, tabletas y escritorio sin perder la estructura visual del diseño de Figma.

## Enfoque

El proyecto utiliza CSS responsive con media queries y unidades relativas.

Se debe mantener el diseño mobile first siempre que sea posible.

## Puntos de ruptura

Los puntos de ruptura existentes en `css/index.css` son:

- 480px.
- 767px.
- 768px.
- 1024px.

El criterio de revisión establece comprobar especialmente los cambios de maquetación en 768px y 1100px. En la comprobación real se revisó también 1222 × 793 px, sin aplicar cambios responsive nuevos.

No añadir ni cambiar puntos de ruptura sin revisar antes las reglas existentes y comprobar qué componentes dependen de ellas.

## Comprobaciones de pantalla

La revisión final debe realizarse, como mínimo, en estos anchos:

- 320px.
- 375px.
- 768px.
- 1024px.
- 1440px.

Comprobar:

- Que no aparece desplazamiento horizontal involuntario.
- Que las imágenes conservan sus proporciones.
- Que los títulos no se salen de la pantalla.
- Que los textos largos pueden saltar de línea.
- Que los botones y enlaces se pueden pulsar cómodamente.
- Que el footer se muestra completo.
- Que las colecciones se pueden desplazar con el dedo.
- Que las alturas fijas no cortan contenido.

## Imágenes y mapas

Las imágenes deben adaptarse al ancho disponible y conservar sus proporciones.

Los mapas utilizan imágenes con chinchetas posicionadas mediante porcentajes.

Las chinchetas deben:

- Mantener su posición respecto al mapa.
- Tener un área táctil suficiente.
- Ser accesibles mediante teclado.
- Mantener un indicador de foco visible.

No se debe sustituir el sistema de mapas por Leaflet ni introducir otro sistema sin autorización.

## Menú móvil

El menú debe:

- Abrirse y cerrarse mediante su botón.
- Actualizar `aria-expanded`.
- Cerrarse con Escape.
- Devolver el foco al botón al cerrarse con Escape.
- Mantenerse visible y no quedar tapado por el header.

## Formularios

Los campos de entrada deben tener un tamaño de letra de al menos 16px para evitar el zoom automático de iOS al enfocarlos.

Los campos y botones deben tener un área táctil cómoda.

## Hover, teclado y dispositivos táctiles

Los efectos que dependen del ratón deben tener alternativas accesibles.

Comprobar:

- `:focus-visible` en enlaces y botones.
- Estados de foco equivalentes cuando sea necesario.
- Comportamiento en pantallas táctiles, donde no existe un hover convencional.

## Movimiento reducido

El proyecto debe respetar la preferencia del sistema `prefers-reduced-motion`.

La revisión del 20 de diciembre de 2026 encontró comprobaciones de esta preferencia en:

- `css/index.css`.
- `js/index.js`.
- `js/biblioteca.js`.
- `js/jomo.js`.

No debe afirmarse que una animación está completamente comprobada hasta probarla con la preferencia activada en un navegador.

## Estado de la revisión

La auditoría estática del 20 de diciembre de 2026 detectó aspectos pendientes de revisión:

- Tamaño táctil de las chinchetas.
- Tamaño táctil de los campos y botones de formularios.
- Alternativas de teclado para algunos estados hover.
- Punto de ruptura de 1024px frente al objetivo de 1100px.
- Comprobación visual final en los cinco anchos indicados.

Estas observaciones corresponden a la auditoría estática y no implican que se hayan confirmado incidencias visuales ni que se hayan aprobado cambios responsive.

La comparación visual final con Figma se ha realizado el 21 de diciembre de 2026. La responsable ha comprobado el responsive en móvil real y escritorio, incluida una vista a 1222 × 793 px. Los hallazgos detectados en las auditorías estáticas se han contrastado visualmente y no se consideran incidencias pendientes de entrega.

No se modifica el responsive sin confirmación visual de la responsable.