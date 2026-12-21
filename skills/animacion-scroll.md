# Skill: animación de imágenes con scroll

## Escritorio

- Cada imagen que se mueve lleva `data-vuelo="nombre"` y su hueco de destino `data-destino="nombre"`.
- Se anima con `transform: translate() scale()`, nunca con `top` ni `left`.
- Se alinea por el centro y se escala con `Math.min` para no recortar.
- Se recalcula en `load`, `resize` y al cargar las fuentes.
- Al llegar, la imagen recibe `pointer-events: none` para no tapar el enlace.
- El cálculo de inicio y fin se limita al scroll máximo para que las imágenes no se queden a medio recorrido.

## Móvil

- Las imágenes del manifiesto no se mueven: permanecen en su sitio.
- En los apartados inferiores aparecen copias de las imágenes, creadas por JavaScript.
- Los destinos de móvil usan el atributo `data-destino-movil` y los de escritorio `data-destino`.
- CSS decide qué versión se ve; JavaScript solo crea las copias.

## Movimiento reducido

- Con `prefers-reduced-motion`, la imagen aparece ya colocada.
- El texto del footer en bucle se detiene con esa preferencia y también al pasar el ratón por encima.

## Comprobación

- En escritorio, las imágenes se mueven y se colocan sobre los apartados.
- En móvil, no se mueven y aparecen las copias en los tres apartados.
- Con "Reducir movimiento" activado en el sistema, no hay animación.
- El 21 de diciembre se comprobó que el cálculo limitado al scroll máximo está presente en `js/index.js`. No se documenta una prueba visual específica de ese ajuste.